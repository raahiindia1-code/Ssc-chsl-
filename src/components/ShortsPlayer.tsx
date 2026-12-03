import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  HelpCircle,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Video,
  Volume2,
  VolumeX,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { ShortQuestion, StudyLanguage } from '../types/curriculum';
import { exportShortVideo } from '../utils/exportShortVideo';
import { ShortsVisualStage } from './ShortsVisualStage';

interface ShortsPlayerProps {
  question: ShortQuestion;
  isCompleted: boolean;
  onMarkCompleted: (questionId: string) => void;
  onNextQuestion?: () => void;
  hasNextQuestion?: boolean;
}

type DeckTab = 'class1' | 'trick' | 'mindset' | 'doubt';

// Tiny silent WAV used synchronously on user click to unlock audio inside iFrames
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

export function ShortsPlayer({
  question,
  isCompleted,
  onMarkCompleted,
  onNextQuestion,
  hasNextQuestion,
}: ShortsPlayerProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<0.85 | 1 | 1.25>(1);
  const [language, setLanguage] = useState<StudyLanguage>('hindi');
  const [questionLang, setQuestionLang] = useState<'hi' | 'en'>('hi');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<DeckTab>('class1');

  // Doubt tutor state
  const [doubtInput, setDoubtInput] = useState('');
  const [doubtAnswer, setDoubtAnswer] = useState<string | null>(null);
  const [isAskingDoubt, setIsAskingDoubt] = useState(false);
  const [doubtError, setDoubtError] = useState<string | null>(null);

  // Video Export state (720x1280 9:16 for YouTube Shorts)
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState<{
    percent: number;
    label: string;
  } | null>(null);
  const [exportedVideo, setExportedVideo] = useState<{
    url: string;
    filename: string;
    durationSec: number;
    extension: string;
  } | null>(null);
  const [exportError, setExportError] = useState<string | null>(null);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const audioCacheRef = useRef<Map<string, string>>(new Map());
  const audioBlobCacheRef = useRef<Map<string, Blob>>(new Map());
  const isPlayingRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);
  const exportAbortRef = useRef<AbortController | null>(null);
  const exportedUrlRef = useRef<string | null>(null);

  isPlayingRef.current = isPlaying;
  exportedUrlRef.current = exportedVideo?.url ?? null;

  const getOrCreateAudioEl = useCallback(() => {
    if (!audioElRef.current) {
      const el = new Audio();
      el.preload = 'auto';
      audioElRef.current = el;
    }
    return audioElRef.current;
  }, []);

  const stopPlayback = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.onended = null;
      audioElRef.current.onerror = null;
    }
    if (fallbackTimerRef.current) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  }, []);

  // Reset player state when question changes
  useEffect(() => {
    stopPlayback();
    exportAbortRef.current?.abort();
    setIsExporting(false);
    setExportProgress(null);
    setExportError(null);
    setExportedVideo((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
    setSceneIndex(0);
    setIsPlaying(false);
    setAudioError(null);
    setSelectedOption(null);
    setDoubtAnswer(null);
    setDoubtError(null);
    setDoubtInput('');
  }, [question.id, stopPlayback]);

  // Cleanup object URLs on unmount
  useEffect(() => {
    const cache = audioCacheRef.current;
    const blobCache = audioBlobCacheRef.current;
    return () => {
      stopPlayback();
      exportAbortRef.current?.abort();
      if (exportedUrlRef.current) {
        URL.revokeObjectURL(exportedUrlRef.current);
      }
      cache.forEach((url) => URL.revokeObjectURL(url));
      cache.clear();
      blobCache.clear();
    };
  }, [stopPlayback]);

  const unlockAudioSync = useCallback(() => {
    try {
      const el = getOrCreateAudioEl();
      if (!el.src || el.paused) {
        el.src = SILENT_WAV_DATA_URI;
        el.muted = false;
        const p = el.play();
        if (p && typeof p.catch === 'function') {
          p.catch(() => {});
        }
      }
    } catch {
      // Ignore unlock failures
    }
  }, [getOrCreateAudioEl]);

  const fetchSceneAudioBlob = useCallback(
    async (q: ShortQuestion, idx: number, lang: StudyLanguage): Promise<Blob | null> => {
      const scene = q.scenes[idx];
      if (!scene) return null;

      const cacheKey = `${q.id}|${idx}|${lang}`;
      const existingBlob = audioBlobCacheRef.current.get(cacheKey);
      if (existingBlob) return existingBlob;

      const text =
        lang === 'hindi'
          ? scene.hindiVoice || scene.hinglishVoice
          : lang === 'hinglish'
          ? scene.hinglishVoice
          : scene.englishVoice;

      const style =
        lang === 'hindi'
          ? 'Warm, crystal-clear Indian teacher speaking natural simple Hindi slowly so every step is easy to follow'
          : lang === 'hinglish'
          ? 'Warm, energetic Indian teacher speaking crystal-clear Hinglish slowly and simply so any beginner understands every calculation step'
          : 'Warm, energetic teacher speaking clear simple English slowly step by step';

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          voiceName: lang === 'english' ? 'Puck' : 'Kore',
          style,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.audioBase64) {
        throw new Error(data.error || 'Voiceover could not be generated.');
      }

      const binary = atob(data.audioBase64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
      audioBlobCacheRef.current.set(cacheKey, blob);
      return blob;
    },
    []
  );

  const fetchSceneAudioUrl = useCallback(
    async (q: ShortQuestion, idx: number, lang: StudyLanguage) => {
      const cacheKey = `${q.id}|${idx}|${lang}`;
      const existing = audioCacheRef.current.get(cacheKey);
      if (existing) return existing;

      const blob = await fetchSceneAudioBlob(q, idx, lang);
      if (!blob) return null;
      const url = URL.createObjectURL(blob);
      audioCacheRef.current.set(cacheKey, url);
      return url;
    },
    [fetchSceneAudioBlob]
  );

  // Play active scene when isPlaying is true
  useEffect(() => {
    if (!isPlaying) {
      stopPlayback();
      return;
    }

    let cancelled = false;

    const advanceOrFinish = () => {
      if (cancelled || !isPlayingRef.current) return;
      if (sceneIndex < question.scenes.length - 1) {
        setSceneIndex((prev) => prev + 1);
      } else {
        setIsPlaying(false);
        onMarkCompleted(question.id);
      }
    };

    const runScene = async () => {
      stopPlayback();
      setAudioError(null);

      // Prefetch next scene in background
      if (!isMuted && sceneIndex + 1 < question.scenes.length) {
        fetchSceneAudioUrl(question, sceneIndex + 1, language).catch(() => {});
      }

      if (isMuted) {
        fallbackTimerRef.current = window.setTimeout(
          advanceOrFinish,
          Math.round(5500 / playbackSpeed)
        );
        return;
      }

      setIsLoadingAudio(true);
      try {
        const audioUrl = await fetchSceneAudioUrl(question, sceneIndex, language);
        if (cancelled || !isPlayingRef.current || !audioUrl) {
          setIsLoadingAudio(false);
          return;
        }
        setIsLoadingAudio(false);

        const audio = getOrCreateAudioEl();
        audio.src = audioUrl;
        audio.playbackRate = playbackSpeed;
        audio.muted = false;
        audio.volume = 1;

        audio.onended = () => {
          advanceOrFinish();
        };
        audio.onerror = () => {
          setAudioError('Browser could not decode the audio stream.');
          fallbackTimerRef.current = window.setTimeout(advanceOrFinish, 5500);
        };

        await audio.play();
      } catch (err: unknown) {
        if (cancelled) return;
        setIsLoadingAudio(false);
        const msg =
          err instanceof Error ? err.message : 'AI Voiceover unavailable right now.';
        setAudioError(msg);
        fallbackTimerRef.current = window.setTimeout(
          advanceOrFinish,
          Math.round(6000 / playbackSpeed)
        );
      }
    };

    runScene();

    return () => {
      cancelled = true;
      stopPlayback();
    };
  }, [
    isPlaying,
    sceneIndex,
    language,
    isMuted,
    playbackSpeed,
    question,
    fetchSceneAudioUrl,
    getOrCreateAudioEl,
    stopPlayback,
    onMarkCompleted,
  ]);

  const handleTogglePlay = () => {
    if (!isPlaying) {
      unlockAudioSync();
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    unlockAudioSync();
    setSceneIndex(0);
    setIsPlaying(true);
  };

  const handleOptionPick = (idx: number) => {
    setSelectedOption(idx);
    if (idx === question.correctIndex) {
      onMarkCompleted(question.id);
    }
  };

  const handleExportYouTubeShort = async () => {
    if (isExporting) return;
    stopPlayback();
    setIsPlaying(false);
    setIsExporting(true);
    setExportError(null);
    setExportProgress({ percent: 4, label: 'Initializing 9:16 video export...' });

    if (exportedVideo?.url) {
      URL.revokeObjectURL(exportedVideo.url);
      setExportedVideo(null);
    }

    const controller = new AbortController();
    exportAbortRef.current = controller;

    try {
      const result = await exportShortVideo({
        question,
        language,
        questionLang,
        playbackSpeed,
        fetchSceneAudioBlob: (idx) => fetchSceneAudioBlob(question, idx, language),
        onProgress: setExportProgress,
        signal: controller.signal,
      });

      const url = URL.createObjectURL(result.blob);
      const safeTitle = question.id.replace(/[^a-zA-Z0-9_-]/g, '');
      const filename = `ssc-chsl-2026-day${question.day}-${safeTitle}-9x16.${result.extension}`;

      setExportedVideo({
        url,
        filename,
        durationSec: result.durationSec,
        extension: result.extension,
      });

      // Trigger automatic file download
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err: unknown) {
      if (controller.signal.aborted) {
        setExportError(null);
      } else {
        setExportError(
          err instanceof Error ? err.message : 'Could not export 9:16 video.'
        );
      }
    } finally {
      setIsExporting(false);
      exportAbortRef.current = null;
    }
  };

  const handleAskDoubt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtInput.trim() || isAskingDoubt) return;
    setIsAskingDoubt(true);
    setDoubtError(null);

    try {
      const res = await fetch('/api/doubt-tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionText:
            questionLang === 'hi' ? question.questionTextHi : question.questionText,
          currentTrick: question.speedTrickFormula,
          userDoubt: doubtInput.trim(),
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not answer doubt');
      }
      setDoubtAnswer(data.answer);
    } catch (err: unknown) {
      setDoubtError(err instanceof Error ? err.message : 'Error getting explanation');
    } finally {
      setIsAskingDoubt(false);
    }
  };

  const displayQuestionText =
    questionLang === 'hi'
      ? question.questionTextHi || question.questionText
      : question.questionText;

  const displayOptions =
    questionLang === 'hi'
      ? question.optionsHi || question.options
      : question.options;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* LEFT ZONE (Interactive 9:16 Shorts Video Stage) */}
      <div className="lg:col-span-5 flex flex-col items-center">
        <div className="w-full max-w-[380px] rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          {/* 9:16 Vertical Shorts White Notebook Container */}
          <div className="aspect-[9/16] min-h-[580px] w-full rounded-xl overflow-hidden bg-white border border-slate-200 relative">
            <ShortsVisualStage
              question={question}
              sceneIndex={sceneIndex}
              language={language}
              questionLang={questionLang}
              playbackSpeed={playbackSpeed}
              isPlaying={isPlaying}
            />
          </div>

          {/* Playback Controls Deck */}
          <div className="mt-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSceneIndex((p) => Math.max(0, p - 1));
                  }}
                  disabled={sceneIndex === 0}
                  aria-label="Previous step"
                  className="h-10 w-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="h-10 px-4 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isLoadingAudio ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                  <span>
                    {isLoadingAudio
                      ? 'Loading Voice'
                      : isPlaying
                      ? 'Pause'
                      : 'Play AI Voice'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSceneIndex((p) =>
                      Math.min(question.scenes.length - 1, p + 1)
                    );
                  }}
                  disabled={sceneIndex === question.scenes.length - 1}
                  aria-label="Next step"
                  className="h-10 w-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleReplay}
                  aria-label="Replay from start"
                  title="Replay from Step 1"
                  className="h-10 w-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute AI voice' : 'Mute AI voice'}
                  title={isMuted ? 'Unmute AI Voice' : 'Mute AI Voice'}
                  className="h-10 w-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-rose-600" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-sky-600" />
                  )}
                </button>
              </div>
            </div>

            {/* 3-Way Voice Language & Speed Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
              <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg">
                <button
                  type="button"
                  onClick={() => setLanguage('hindi')}
                  className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'hindi'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  हिंदी Voice
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('hinglish')}
                  className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'hinglish'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Hinglish
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('english')}
                  className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === 'english'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  English
                </button>
              </div>

              <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg">
                {([0.85, 1, 1.25] as const).map((spd) => (
                  <button
                    key={spd}
                    type="button"
                    onClick={() => setPlaybackSpeed(spd)}
                    className={`px-2 py-1.5 text-xs font-mono-math rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      playbackSpeed === spd
                        ? 'bg-white text-slate-900 shadow-sm font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {spd}x
                  </button>
                ))}
              </div>
            </div>

            {audioError && (
              <div className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Voice notice: {audioError} (Click Play again or unmute your device speaker.)
                </span>
              </div>
            )}

            {/* 9:16 YouTube Shorts Video Export Deck */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              {!isExporting ? (
                <button
                  type="button"
                  onClick={handleExportYouTubeShort}
                  className="w-full h-10 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-medium flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Video className="w-4 h-4 text-sky-400 shrink-0" />
                  <span>Download 9:16 Video (YouTube Shorts)</span>
                </button>
              ) : (
                <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-2.5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-sky-900 truncate">
                      {exportProgress?.label || 'Rendering 9:16 Video...'}
                    </span>
                    <button
                      type="button"
                      onClick={() => exportAbortRef.current?.abort()}
                      aria-label="Cancel video export"
                      className="text-slate-500 hover:text-slate-900 shrink-0 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-sky-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-600 transition-all duration-200"
                      style={{ width: `${exportProgress?.percent ?? 10}%` }}
                    />
                  </div>
                </div>
              )}

              {exportError && (
                <p className="text-xs text-rose-600">{exportError}</p>
              )}

              {exportedVideo && (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-2.5 flex items-center gap-3">
                  <video
                    src={exportedVideo.url}
                    controls
                    playsInline
                    className="w-16 aspect-[9/16] rounded-md border border-slate-200 bg-white object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="text-xs font-semibold text-emerald-900">
                      9:16 YouTube Video Ready
                    </div>
                    <div className="text-[11px] text-emerald-800 tabular-nums">
                      720×1280 HD · {exportedVideo.durationSec}s · .{exportedVideo.extension.toUpperCase()}
                    </div>
                    <a
                      href={exportedVideo.url}
                      download={exportedVideo.filename}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Save Video File</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT ZONE (Question Practice + Hindi Toggle + Easy Logic + 10-Sec Trick + SSC Mindset + Doubt Tutor) */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-sky-700">Day {question.day}</span>
            <span aria-hidden="true">·</span>
            <span>{question.section}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              Asked {question.repeatCount}× ({question.yearsAsked[0]}–{question.yearsAsked[question.yearsAsked.length - 1]})
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-emerald-700">
              {question.probability2026}
            </span>
          </div>

          <div className="flex items-start justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 text-balance leading-snug">
              {question.title}
            </h2>
            <button
              type="button"
              onClick={() => onMarkCompleted(question.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                isCompleted
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{isCompleted ? 'Mastered' : 'Mark Done'}</span>
            </button>
          </div>
        </div>

        {/* Actual Exam Question & Interactive Self-Test Options with EN / हिंदी Toggle */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <span>2026 Exam Question</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-math">
                Normal: {question.solveTimeTraditional} → Trick: {question.solveTimeTrick}
              </span>
            </div>

            <div className="flex items-center gap-0.5 p-0.5 bg-slate-200/70 rounded-md">
              <button
                type="button"
                onClick={() => setQuestionLang('hi')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  questionLang === 'hi'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                हिंदी में पढ़ें
              </button>
              <button
                type="button"
                onClick={() => setQuestionLang('en')}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  questionLang === 'en'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                English
              </button>
            </div>
          </div>

          <p className="text-[15px] sm:text-base font-medium text-slate-900 leading-relaxed">
            {displayQuestionText}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {displayOptions.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === question.correctIndex;
              const hasPicked = selectedOption !== null;

              let btnStyle =
                'bg-white border-slate-200 text-slate-800 hover:border-sky-300 hover:bg-sky-50/40';
              if (hasPicked) {
                if (isCorrect) {
                  btnStyle =
                    'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold';
                } else if (isSelected && !isCorrect) {
                  btnStyle = 'bg-rose-50 border-rose-300 text-rose-900';
                } else {
                  btnStyle = 'bg-white border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={`${idx}-${opt}`}
                  type="button"
                  onClick={() => handleOptionPick(idx)}
                  className={`min-h-[42px] px-3.5 py-2 rounded-lg border text-left text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${btnStyle}`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="font-mono-math text-xs text-slate-500 shrink-0">
                      ({String.fromCharCode(65 + idx)})
                    </span>
                    <span className="truncate">{opt}</span>
                  </span>
                  {hasPicked && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  {hasPicked && isSelected && !isCorrect && (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Concept Deck Tabs: Easy Step Logic / 10-Sec Trick / SSC Mindset / Ask AI Doubt */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            <button
              type="button"
              onClick={() => setActiveTab('class1')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'class1'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              सरल तरीका (Easy Logic)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('trick')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'trick'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              10-Sec Speed Trick
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mindset')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'mindset'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              SSC 20-Yr Twist
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('doubt')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'doubt'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ask AI Doubt
            </button>
          </div>

          {activeTab === 'class1' && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed">
                {language === 'hindi'
                  ? question.class1AnalogyHi || question.class1AnalogyHinglish
                  : language === 'hinglish'
                  ? question.class1AnalogyHinglish
                  : question.class1AnalogyEnglish}
              </p>
              <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>PYQ Years: {question.yearsAsked.join(', ')}</span>
                <button
                  type="button"
                  onClick={handleReplay}
                  className="text-sky-700 font-medium hover:underline cursor-pointer"
                >
                  सुनें और देखें Step-by-Step →
                </button>
              </div>
            </div>
          )}

          {activeTab === 'trick' && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div>
                <div className="text-xs font-medium text-sky-700 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  <span>{question.speedTrickTitle}</span>
                </div>
                <div className="mt-1 font-mono-math text-sm font-semibold text-slate-900 bg-sky-50 border border-sky-100 rounded-lg px-3 py-2">
                  {question.speedTrickFormula}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                  <div className="text-xs font-semibold text-slate-700 mb-1">
                    Why Slow Method Fails ({question.solveTimeTraditional})
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {question.slowMethodSummary}
                  </p>
                </div>
                <div className="rounded-lg bg-amber-50/70 border border-amber-200 p-3">
                  <div className="text-xs font-semibold text-amber-900 mb-1">
                    Exam Trap Warning
                  </div>
                  <p className="text-xs text-amber-800 leading-relaxed">
                    {question.examTrap}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'mindset' && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                <Brain className="w-4 h-4 text-sky-600" />
                <span>SSC 20 साल से इस सवाल को कैसे घुमाकर बनाता है:</span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {questionLang === 'hi' || language === 'hindi'
                  ? question.sscMindsetHi
                  : question.sscMindset}
              </p>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600">
                <span className="font-semibold text-slate-800">Option Trap Check: </span>
                {question.examTrap}
              </div>
            </div>
          )}

          {activeTab === 'doubt' && (
            <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <form onSubmit={handleAskDoubt} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={doubtInput}
                  onChange={(e) => setDoubtInput(e.target.value)}
                  placeholder={
                    language === 'english'
                      ? 'Ask any step: e.g. "Why did we divide by 125?"'
                      : 'अपना सवाल पूछें: जैसे "125 कहाँ से आया? और आसान समझाओ"'
                  }
                  className="flex-1 h-10 px-3 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
                <button
                  type="submit"
                  disabled={isAskingDoubt || !doubtInput.trim()}
                  className="h-10 px-4 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium flex items-center justify-center gap-1.5 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isAskingDoubt ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <HelpCircle className="w-3.5 h-3.5" />
                  )}
                  <span>Explain Simpler</span>
                </button>
              </form>

              {doubtError && (
                <p className="text-xs text-rose-600">{doubtError}</p>
              )}

              {doubtAnswer && (
                <div className="rounded-lg bg-sky-50/70 border border-sky-200 p-3 text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                  {doubtAnswer}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Step Navigation inside Day */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {question.scenes.map((sc, idx) => (
              <button
                key={sc.stageLabel}
                type="button"
                onClick={() => setSceneIndex(idx)}
                className={`px-2.5 py-1 rounded-md text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sceneIndex === idx
                    ? 'bg-sky-50 text-sky-800 font-semibold border border-sky-200'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {idx + 1}. {sc.stageLabel}
              </button>
            ))}
          </div>

          {hasNextQuestion && onNextQuestion && (
            <button
              type="button"
              onClick={onNextQuestion}
              className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next Pattern Short</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
