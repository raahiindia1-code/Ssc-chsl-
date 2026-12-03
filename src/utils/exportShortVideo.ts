import { ShortQuestion, StudyLanguage } from '../types/curriculum';

export interface ExportShortVideoOptions {
  question: ShortQuestion;
  language: StudyLanguage;
  questionLang: 'hi' | 'en';
  playbackSpeed: number;
  fetchSceneAudioBlob: (sceneIdx: number) => Promise<Blob | null>;
  onProgress: (info: { percent: number; label: string }) => void;
  signal?: AbortSignal;
}

export interface ExportedShortVideoResult {
  blob: Blob;
  mimeType: string;
  extension: 'mp4' | 'webm';
  durationSec: number;
}

const WIDTH = 720;
const HEIGHT = 1280;

function pickSupportedMimeType(): { mimeType: string; extension: 'mp4' | 'webm' } {
  const candidates: Array<{ mimeType: string; extension: 'mp4' | 'webm' }> = [
    { mimeType: 'video/mp4;codecs=avc1,mp4a', extension: 'mp4' },
    { mimeType: 'video/mp4', extension: 'mp4' },
    { mimeType: 'video/webm;codecs=vp9,opus', extension: 'webm' },
    { mimeType: 'video/webm;codecs=vp8,opus', extension: 'webm' },
    { mimeType: 'video/webm', extension: 'webm' },
  ];

  for (const c of candidates) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(c.mimeType)) {
      return c;
    }
  }
  return { mimeType: 'video/webm', extension: 'webm' };
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 6
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

export async function exportShortVideo(
  options: ExportShortVideoOptions
): Promise<ExportedShortVideoResult> {
  const {
    question,
    language,
    questionLang,
    playbackSpeed,
    fetchSceneAudioBlob,
    onProgress,
    signal,
  } = options;

  if (typeof MediaRecorder === 'undefined') {
    throw new Error('Your browser does not support video recording export.');
  }

  // Create & resume AudioContext synchronously inside user action flow
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const audioCtx = new AudioCtx();
  if (audioCtx.state === 'suspended') {
    await audioCtx.resume();
  }

  const dest = audioCtx.createMediaStreamDestination();

  // Keep a zero-gain oscillator connected so the audio track never stalls between scenes
  const silentOsc = audioCtx.createOscillator();
  const zeroGain = audioCtx.createGain();
  zeroGain.gain.value = 0;
  silentOsc.connect(zeroGain);
  zeroGain.connect(dest);
  silentOsc.start();

  const cleanupAudio = () => {
    try {
      silentOsc.stop();
    } catch {
      // Ignore
    }
    try {
      audioCtx.close();
    } catch {
      // Ignore
    }
  };

  try {
    onProgress({ percent: 8, label: 'Preparing AI voice & teacher canvas...' });

    const [teacherImg, ...sceneBlobs] = await Promise.all([
      loadImage('/assets/aistudio/image_644cccf3.png'),
      ...question.scenes.map((_, idx) =>
        fetchSceneAudioBlob(idx).catch(() => null)
      ),
    ]);

    if (signal?.aborted) {
      throw new Error('Export cancelled');
    }

    onProgress({ percent: 20, label: 'Decoding AI audio tracks...' });

    const decodedBuffers: Array<AudioBuffer | null> = [];
    for (const blob of sceneBlobs) {
      if (!blob) {
        decodedBuffers.push(null);
        continue;
      }
      try {
        const arr = await blob.arrayBuffer();
        const buf = await audioCtx.decodeAudioData(arr);
        decodedBuffers.push(buf);
      } catch {
        decodedBuffers.push(null);
      }
    }

    const sceneDurations = decodedBuffers.map((buf) =>
      buf ? Math.max(3.2, buf.duration / playbackSpeed + 0.35) : 5.2
    );
    const totalDuration = sceneDurations.reduce((a, b) => a + b, 0);

    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D video canvas.');
    }

    const { mimeType, extension } = pickSupportedMimeType();
    const canvasStream = canvas.captureStream(30);
    const combinedStream = new MediaStream([
      ...canvasStream.getVideoTracks(),
      ...dest.stream.getAudioTracks(),
    ]);

    const chunks: BlobPart[] = [];
    const recorder = new MediaRecorder(combinedStream, {
      mimeType,
      videoBitsPerSecond: 3_000_000,
      audioBitsPerSecond: 128_000,
    });

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        chunks.push(e.data);
      }
    };

    const recordingStopped = new Promise<void>((resolve) => {
      recorder.onstop = () => resolve();
    });

    let activeScene = 0;
    let sceneStartMs = performance.now();
    let rafId = 0;
    let aborted = false;

    const renderLoop = () => {
      if (aborted || signal?.aborted) return;
      const now = performance.now();
      const sceneDurMs = sceneDurations[activeScene] * 1000;
      const sceneProgress = Math.min(1, Math.max(0, (now - sceneStartMs) / sceneDurMs));

      drawShortFrame(ctx, {
        question,
        sceneIndex: activeScene,
        sceneProgress,
        language,
        questionLang,
        teacherImg,
        elapsedSec: now / 1000,
      });

      const elapsedBefore = sceneDurations
        .slice(0, activeScene)
        .reduce((a, b) => a + b, 0);
      const totalElapsed = elapsedBefore + (now - sceneStartMs) / 1000;
      const pct = Math.min(98, 25 + Math.round((totalElapsed / totalDuration) * 73));
      onProgress({
        percent: pct,
        label: `Rendering 9:16 Video · Step ${activeScene + 1}/4 (${Math.round(totalElapsed)}s / ${Math.round(totalDuration)}s)`,
      });

      rafId = requestAnimationFrame(renderLoop);
    };

    recorder.start(250);
    rafId = requestAnimationFrame(renderLoop);

    for (let i = 0; i < question.scenes.length; i++) {
      if (signal?.aborted) {
        aborted = true;
        break;
      }
      activeScene = i;
      sceneStartMs = performance.now();

      const buf = decodedBuffers[i];
      if (buf) {
        await new Promise<void>((resolve) => {
          const src = audioCtx.createBufferSource();
          src.buffer = buf;
          src.playbackRate.value = playbackSpeed;
          src.connect(dest);
          const safetyTimer = window.setTimeout(
            resolve,
            Math.round(sceneDurations[i] * 1000)
          );
          src.onended = () => {
            window.setTimeout(() => {
              window.clearTimeout(safetyTimer);
              resolve();
            }, 250);
          };
          src.start();
        });
      } else {
        await new Promise<void>((resolve) =>
          window.setTimeout(resolve, Math.round(sceneDurations[i] * 1000))
        );
      }
    }

    // Hold final frame briefly for a clean ending
    if (!signal?.aborted) {
      await new Promise<void>((resolve) => window.setTimeout(resolve, 350));
    }

    aborted = true;
    cancelAnimationFrame(rafId);

    if (recorder.state !== 'inactive') {
      recorder.stop();
    }
    await recordingStopped;

    canvasStream.getTracks().forEach((t) => t.stop());

    if (signal?.aborted) {
      throw new Error('Export cancelled');
    }

    const finalBlob = new Blob(chunks, { type: mimeType });
    onProgress({ percent: 100, label: '9:16 Video Ready for YouTube!' });

    return {
      blob: finalBlob,
      mimeType,
      extension,
      durationSec: Math.round(totalDuration),
    };
  } finally {
    cleanupAudio();
  }
}

interface DrawFrameParams {
  question: ShortQuestion;
  sceneIndex: number;
  sceneProgress: number;
  language: StudyLanguage;
  questionLang: 'hi' | 'en';
  teacherImg: HTMLImageElement | null;
  elapsedSec: number;
}

function drawShortFrame(ctx: CanvasRenderingContext2D, params: DrawFrameParams) {
  const {
    question,
    sceneIndex,
    sceneProgress,
    language,
    questionLang,
    teacherImg,
    elapsedSec,
  } = params;
  const scene = question.scenes[sceneIndex] ?? question.scenes[0];

  // 1. White Notebook Background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle ruled notebook horizontal lines
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 1;
  for (let y = 52; y < HEIGHT; y += 46) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(WIDTH, y);
    ctx.stroke();
  }

  const padX = 32;
  const contentW = WIDTH - padX * 2;

  // 2. Top 4-Segment Progress Bar
  const segGap = 10;
  const segW = (contentW - segGap * 3) / 4;
  for (let i = 0; i < 4; i++) {
    const sx = padX + i * (segW + segGap);
    drawRoundedRect(ctx, sx, 26, segW, 8, 4);
    ctx.fillStyle = '#e2e8f0';
    ctx.fill();

    const fillRatio = i < sceneIndex ? 1 : i === sceneIndex ? sceneProgress : 0;
    if (fillRatio > 0) {
      drawRoundedRect(ctx, sx, 26, Math.max(8, segW * fillRatio), 8, 4);
      ctx.fillStyle = i < sceneIndex ? '#0284c7' : '#f59e0b';
      ctx.fill();
    }
  }

  // 3. Header Metadata Row
  ctx.font = '600 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#0369a1';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    `SSC CHSL 2026 · Day ${question.day} · ${question.section} · Step ${sceneIndex + 1}/4`,
    padX,
    60
  );

  const trickBadge = `${question.solveTimeTrick} Trick`;
  ctx.font = '700 20px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#b45309';
  const badgeW = ctx.measureText(trickBadge).width;
  ctx.fillText(trickBadge, WIDTH - padX - badgeW, 60);

  // Header divider
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padX, 82);
  ctx.lineTo(WIDTH - padX, 82);
  ctx.stroke();

  // 4. Question Block (Pinned Top, Full Width)
  const qTextFull =
    questionLang === 'hi'
      ? question.questionTextHi || question.questionText
      : question.questionText;
  const qVisible =
    sceneIndex === 0
      ? qTextFull.slice(
          0,
          Math.max(1, Math.floor(qTextFull.length * Math.min(1, sceneProgress / 0.42)))
        )
      : qTextFull;

  ctx.font = '600 23px "Plus Jakarta Sans", system-ui, sans-serif';
  const qLines = wrapTextLines(ctx, qVisible, contentW - 36, sceneIndex === 0 ? 5 : 3);
  const showOptions = sceneIndex === 0 || sceneIndex === 3;
  const qBoxH = 54 + qLines.length * 32 + (showOptions ? 104 : 12);

  drawRoundedRect(ctx, padX, 98, contentW, qBoxH, 14);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.font = '700 19px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#075985';
  ctx.fillText(questionLang === 'hi' ? 'प्रश्न (Question):' : 'Question:', padX + 18, 122);

  ctx.font = '600 23px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#0f172a';
  qLines.forEach((line, idx) => {
    ctx.fillText(line, padX + 18, 156 + idx * 32);
  });

  if (showOptions) {
    const opts =
      questionLang === 'hi' ? question.optionsHi || question.options : question.options;
    const optStartY = 152 + qLines.length * 32 + 6;
    const optColW = (contentW - 36 - 12) / 2;

    opts.slice(0, 4).forEach((opt, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const ox = padX + 18 + col * (optColW + 12);
      const oy = optStartY + row * 44;
      const isWinner = sceneIndex === 3 && idx === question.correctIndex;

      drawRoundedRect(ctx, ox, oy, optColW, 36, 8);
      ctx.fillStyle = isWinner ? '#ecfdf5' : '#ffffff';
      ctx.fill();
      ctx.strokeStyle = isWinner ? '#10b981' : '#e2e8f0';
      ctx.lineWidth = isWinner ? 2 : 1;
      ctx.stroke();

      ctx.font = isWinner
        ? '700 19px "Plus Jakarta Sans", system-ui, sans-serif'
        : '500 19px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.fillStyle = isWinner ? '#065f46' : '#334155';
      const label = `(${String.fromCharCode(65 + idx)}) ${opt}`;
      const truncated =
        ctx.measureText(label).width > optColW - 20
          ? `${label.slice(0, 22)}...`
          : label;
      ctx.fillText(truncated, ox + 12, oy + 19);
    });
  }

  let cursorY = 98 + qBoxH + 18;

  // 5. Visual Cue / Diagram Summary Strip (Full Width)
  const cueH = 82;
  drawRoundedRect(ctx, padX, cursorY, contentW, cueH, 12);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const cue = scene.visualCue;
  const colW = (contentW - 36 - 14) / 2;

  drawRoundedRect(ctx, padX + 16, cursorY + 12, colW, 58, 8);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.stroke();

  ctx.font = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(cue?.labelA || 'Step Focus', padX + 28, cursorY + 29);
  ctx.font = '700 20px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#075985';
  ctx.fillText(
    (cue?.valueA || scene.stageLabel).slice(0, 24),
    padX + 28,
    cursorY + 53
  );

  drawRoundedRect(ctx, padX + 16 + colW + 14, cursorY + 12, colW, 58, 8);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.stroke();

  ctx.font = '500 16px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText(cue?.labelB || 'Formula / Trick', padX + 28 + colW + 14, cursorY + 29);
  ctx.font = '700 20px "IBM Plex Mono", monospace';
  ctx.fillStyle = '#b45309';
  ctx.fillText(
    (cue?.valueB || cue?.equation || scene.highlightPill).slice(0, 24),
    padX + 28 + colW + 14,
    cursorY + 53
  );

  cursorY += cueH + 18;

  // 6. Full-Width Copy Calculation Solution Box
  const footerTop = 1084;
  const solH = footerTop - cursorY - 18;

  drawRoundedRect(ctx, padX, cursorY, contentW, solH, 16);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  let solY = cursorY + 28;
  ctx.font = '700 19px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#0f172a';
  ctx.fillText(
    questionLang === 'hi'
      ? `हल (कॉपी में स्टेप-बाय-स्टेप): ${scene.stageLabel}`
      : `Step-by-Step Solution: ${scene.stageLabel}`,
    padX + 20,
    solY
  );
  solY += 22;

  ctx.strokeStyle = '#f1f5f9';
  ctx.beginPath();
  ctx.moveTo(padX + 20, solY);
  ctx.lineTo(WIDTH - padX - 20, solY);
  ctx.stroke();
  solY += 24;

  // Prior steps summary stacked vertically
  const priorScenes = question.scenes.slice(0, sceneIndex);
  if (priorScenes.length > 0) {
    ctx.font = '500 18px "Plus Jakarta Sans", system-ui, sans-serif';
    priorScenes.forEach((ps, pIdx) => {
      ctx.fillStyle = '#059669';
      ctx.fillText(`✓ Step ${pIdx + 1}:`, padX + 20, solY);
      ctx.fillStyle = '#64748b';
      ctx.fillText(ps.highlightPill, padX + 120, solY);
      solY += 28;
    });
    solY += 8;
  }

  // Active Step Headline
  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#0f172a';
  const headLines = wrapTextLines(ctx, scene.headline, contentW - 44, 2);
  headLines.forEach((hl) => {
    ctx.fillText(hl, padX + 20, solY);
    solY += 32;
  });
  solY += 10;

  // Vertical Step-by-Step Calculation Lines (Animated reveal synced to sceneProgress)
  scene.boardLines.forEach((line, idx) => {
    const startThreshold = idx * 0.22;
    const localRatio = Math.min(
      1,
      Math.max(0, (sceneProgress - startThreshold) / 0.22)
    );
    if (localRatio <= 0) return;

    const visibleLine = line.slice(0, Math.max(1, Math.floor(line.length * localRatio)));
    ctx.font = '600 22px "IBM Plex Mono", monospace';
    const wrapped = wrapTextLines(ctx, visibleLine, contentW - 92, 2);
    const boxH = 18 + wrapped.length * 30;

    if (solY + boxH < footerTop - 90) {
      drawRoundedRect(ctx, padX + 20, solY - 12, contentW - 40, boxH, 10);
      ctx.fillStyle = '#f8fafc';
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.fillStyle = '#0369a1';
      ctx.fillText(`${idx + 1}.`, padX + 34, solY + 8);

      ctx.fillStyle = '#0c4a6e';
      wrapped.forEach((wl, wIdx) => {
        ctx.fillText(wl, padX + 70, solY + 8 + wIdx * 30);
      });

      solY += boxH + 12;
    }
  });

  // Final Result Banner inside Solution Box (reveals once lines finish or > 68%)
  if (sceneProgress >= 0.65) {
    const bannerY = footerTop - 86;
    drawRoundedRect(ctx, padX + 20, bannerY, contentW - 40, 52, 10);
    ctx.fillStyle = '#ecfdf5';
    ctx.fill();
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = '600 19px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillStyle = '#065f46';
    ctx.fillText(
      sceneIndex === 3 ? 'Final Answer:' : 'Step Result:',
      padX + 36,
      bannerY + 27
    );

    ctx.font = '700 22px "IBM Plex Mono", monospace';
    const pillW = ctx.measureText(scene.highlightPill).width;
    ctx.fillText(scene.highlightPill, WIDTH - padX - 36 - pillW, bannerY + 27);
  }

  // 7. Bottom Teacher Character & Spoken Subtitle Bar
  drawRoundedRect(ctx, padX, footerTop, contentW, 162, 16);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Cropped Circular Teacher Avatar
  const cx = padX + 54;
  const cy = footerTop + 81;
  const r = 40;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  if (teacherImg && teacherImg.naturalWidth > 0) {
    try {
      const iw = teacherImg.naturalWidth;
      const ih = teacherImg.naturalHeight;
      const cropSize = iw * 0.28;
      const sx = iw * 0.26 - cropSize / 2;
      const sy = ih * 0.29 - cropSize / 2;
      ctx.drawImage(teacherImg, sx, sy, cropSize, cropSize, cx - r, cy - r, r * 2, r * 2);
    } catch {
      ctx.fillStyle = '#0284c7';
      ctx.font = '700 22px sans-serif';
      ctx.fillText('Sir', cx - 14, cy + 4);
    }
  } else {
    ctx.fillStyle = '#0284c7';
    ctx.font = '700 22px sans-serif';
    ctx.fillText('Sir', cx - 14, cy + 4);
  }
  ctx.restore();

  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();

  // Teacher Label & Animated Equalizer Bars
  const textStartX = padX + 110;
  ctx.font = '700 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#075985';
  const teacherTitle =
    language === 'hindi'
      ? 'टीचर (हिंदी Voice)'
      : language === 'hinglish'
      ? 'Teacher (Hinglish Voice)'
      : 'Teacher (English Voice)';
  ctx.fillText(teacherTitle, textStartX, footerTop + 34);

  // Equalizer bars
  for (let b = 0; b < 5; b++) {
    const barH = 8 + Math.abs(Math.sin(elapsedSec * 9 + b * 1.1)) * 16;
    const bx = WIDTH - padX - 48 + b * 7;
    const by = footerTop + 34 - barH / 2;
    drawRoundedRect(ctx, bx, by, 4, barH, 2);
    ctx.fillStyle = '#0284c7';
    ctx.fill();
  }

  // Spoken Subtitle Caption
  const caption =
    language === 'hindi'
      ? scene.hindiVoice || scene.hinglishVoice
      : language === 'hinglish'
      ? scene.hinglishVoice
      : scene.englishVoice;
  ctx.font = '500 20px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillStyle = '#334155';
  const subLines = wrapTextLines(ctx, caption, contentW - 134, 3);
  subLines.forEach((sl, sIdx) => {
    ctx.fillText(sl, textStartX, footerTop + 70 + sIdx * 28);
  });
}
