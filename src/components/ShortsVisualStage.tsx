import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { PenLine } from 'lucide-react';
import { ShortQuestion, StudyLanguage } from '../types/curriculum';

interface ShortsVisualStageProps {
  question: ShortQuestion;
  sceneIndex: number;
  language: StudyLanguage;
  questionLang?: 'hi' | 'en';
  playbackSpeed?: number;
  isPlaying: boolean;
}

export function ShortsVisualStage({
  question,
  sceneIndex,
  language,
  questionLang = 'hi',
  playbackSpeed = 1,
  isPlaying,
}: ShortsVisualStageProps) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  const scene = question.scenes[sceneIndex] ?? question.scenes[0];
  const voiceCaption =
    language === 'hindi'
      ? scene.hindiVoice || scene.hinglishVoice
      : language === 'hinglish'
      ? scene.hinglishVoice
      : scene.englishVoice;

  const pageQuestionText =
    questionLang === 'hi'
      ? question.questionTextHi || question.questionText
      : question.questionText;

  const pageOptions =
    questionLang === 'hi'
      ? question.optionsHi || question.options
      : question.options;

  const priorScenes = question.scenes.slice(0, sceneIndex);

  return (
    <div className="relative flex flex-col justify-between h-full w-full bg-white text-slate-900 p-3.5 sm:p-4 overflow-y-auto select-none">
      {/* Subtle white ruled notebook paper lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-65 bg-[linear-gradient(to_bottom,transparent_27px,rgba(148,163,184,0.22)_28px)] bg-[length:100%_28px]"
      />

      {/* TOP: 4-Segment Progress, Header & Full-Width Question */}
      <div className="relative z-10 space-y-2">
        <div className="grid grid-cols-4 gap-1.5" aria-label="Scene progress">
          {question.scenes.map((s, idx) => {
            const state =
              idx < sceneIndex ? 'done' : idx === sceneIndex ? 'active' : 'todo';
            return (
              <div
                key={s.stageLabel}
                className="h-1 rounded-full bg-slate-200 overflow-hidden"
              >
                <motion.div
                  className={`h-full rounded-full ${
                    state === 'done'
                      ? 'bg-sky-600'
                      : state === 'active'
                      ? 'bg-amber-500'
                      : 'bg-transparent'
                  }`}
                  initial={{ width: state === 'done' ? '100%' : '0%' }}
                  animate={{
                    width:
                      state === 'done'
                        ? '100%'
                        : state === 'active'
                        ? isPlaying
                          ? '100%'
                          : '55%'
                        : '0%',
                  }}
                  transition={{
                    duration:
                      state === 'active' && isPlaying
                        ? Math.max(3, 7 / playbackSpeed)
                        : 0.25,
                    ease: 'linear',
                  }}
                />
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500 border-b border-slate-200 pb-1.5">
          <span className="font-medium text-sky-700">
            Day {question.day} · {question.section} · Step {sceneIndex + 1}/4
          </span>
          <span className="font-mono-math font-semibold text-amber-700 tabular-nums">
            {question.solveTimeTrick} Trick
          </span>
        </div>

        {/* Full-Width Question Written First on White Copy */}
        <div className="rounded-lg bg-slate-50/95 border border-slate-200 px-3 py-2 space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold text-sky-800">
              {questionLang === 'hi' ? 'प्रश्न (Question):' : 'Question:'}
            </span>
            {sceneIndex === 0 && isPlaying && (
              <span className="inline-flex items-center gap-1 text-sky-700 font-medium">
                <PenLine className="w-3 h-3" />
                <span>Writing...</span>
              </span>
            )}
          </div>

          <p
            className={`font-medium text-slate-900 leading-snug ${
              sceneIndex === 0 ? 'text-[12.5px]' : 'text-[11.5px] line-clamp-3'
            }`}
          >
            {sceneIndex === 0 && isPlaying ? (
              <TypewriterText
                key={`${question.id}-q-type`}
                text={pageQuestionText}
                delayMs={0}
                charIntervalMs={Math.round(20 / playbackSpeed)}
                isActive={isPlaying}
              />
            ) : (
              pageQuestionText
            )}
          </p>

          {(sceneIndex === 0 || sceneIndex === 3) && (
            <div className="grid grid-cols-2 gap-1 pt-0.5">
              {pageOptions.map((opt, idx) => {
                const isAnswer = sceneIndex === 3 && idx === question.correctIndex;
                return (
                  <div
                    key={`${question.id}-opt-${idx}`}
                    className={`px-2 py-1 rounded border text-[10.5px] truncate ${
                      isAnswer
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="font-mono-math text-slate-400 mr-1">
                      ({String.fromCharCode(65 + idx)})
                    </span>
                    <span>{opt}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* CENTER: Full-Width Copy Calculation Sheet Directly BELOW Question (Zero Side Squish) */}
      <div className="relative z-10 my-2 flex-1 flex flex-col justify-between gap-2 min-h-0">
        {/* Full-width compact diagram / visual cue */}
        <AnimatedDiagramCanvas
          visualMode={question.visualMode}
          sceneIndex={sceneIndex}
          cue={scene.visualCue}
        />

        {/* Full-Width Vertical Notebook Solution Lines */}
        <div className="flex-1 flex flex-col justify-between rounded-xl bg-white/95 border border-slate-200 p-3 space-y-2">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px] border-b border-slate-100 pb-1">
              <span className="font-semibold text-slate-900">
                {questionLang === 'hi' ? 'हल (कॉपी में स्टेप-बाय-स्टेप):' : 'Step-by-Step Solution:'}{' '}
                <span className="text-sky-700">{scene.stageLabel}</span>
              </span>
              {isPlaying && (
                <span className="inline-flex items-center gap-1 text-[10px] text-amber-700 font-medium">
                  <PenLine className="w-3 h-3" />
                  <span>Writing</span>
                </span>
              )}
            </div>

            {/* Prior Completed Steps Stacked Vertically Above */}
            {priorScenes.length > 0 && (
              <div className="space-y-0.5 pb-1.5 border-b border-slate-100">
                {priorScenes.map((ps, pIdx) => (
                  <div
                    key={ps.stageLabel}
                    className="flex items-center justify-between gap-2 text-[10.5px] text-slate-500"
                  >
                    <span className="truncate">
                      <span className="text-emerald-700 font-semibold mr-1">
                        ✓ Step {pIdx + 1}:
                      </span>
                      {ps.headline}
                    </span>
                    <span className="font-mono-math text-slate-700 shrink-0">
                      {ps.highlightPill}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Current Active Step Title */}
            <motion.div
              key={`${question.id}-head-${sceneIndex}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="text-xs sm:text-[13px] font-semibold text-slate-900 leading-snug"
            >
              {scene.headline}
            </motion.div>

            {/* Full-Width Vertical Calculation Lines One Below Another */}
            <div className="space-y-1.5 pt-0.5">
              {scene.boardLines.map((line, i) => (
                <motion.div
                  key={`${question.id}-s${sceneIndex}-l${i}`}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.2,
                    delay: isPlaying ? i * (0.85 / playbackSpeed) : i * 0.05,
                  }}
                  className="w-full rounded-md bg-slate-50/70 border border-slate-100 px-2.5 py-1.5 flex items-start gap-2 text-xs font-mono-math text-sky-950 leading-snug"
                >
                  <span className="text-sky-700 font-semibold shrink-0 tabular-nums">
                    {i + 1}.
                  </span>
                  <span className="flex-1 break-words">
                    {isPlaying ? (
                      <TypewriterText
                        key={`${question.id}-line-${sceneIndex}-${i}`}
                        text={line}
                        delayMs={Math.round((i * 850) / playbackSpeed)}
                        charIntervalMs={Math.round(18 / playbackSpeed)}
                        isActive={isPlaying}
                      />
                    ) : (
                      line
                    )}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Full-Width Highlighted Answer Box at Bottom of Calculation */}
          <motion.div
            key={`${question.id}-pill-${sceneIndex}`}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.22,
              delay: isPlaying ? 1.8 / playbackSpeed : 0.1,
            }}
            className="flex items-center justify-between gap-2 rounded-md bg-emerald-50 border border-emerald-200 px-3 py-1.5"
          >
            <span className="text-[11px] font-medium text-emerald-800 shrink-0">
              {sceneIndex === 3
                ? questionLang === 'hi'
                  ? 'सही उत्तर (Final Answer)'
                  : 'Final Answer'
                : questionLang === 'hi'
                ? 'इस स्टेप का नतीजा'
                : 'Step Result'}
            </span>
            <span className="font-mono-math text-xs sm:text-[13px] font-bold text-emerald-900 truncate">
              {scene.highlightPill}
            </span>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM: Teacher Character Portrait + Spoken Explanation Bar */}
      <div className="relative z-10 rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex items-start gap-2.5">
        <div className="w-11 h-11 rounded-full overflow-hidden border border-slate-300 bg-white relative shrink-0">
          {!avatarFailed ? (
            <img
              src="/assets/aistudio/image_644cccf3.png"
              alt="Teacher character"
              referrerPolicy="no-referrer"
              onError={() => setAvatarFailed(true)}
              className="absolute w-[160px] max-w-none -left-[20px] -top-[60px]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-sky-50 text-sky-800 font-bold text-xs">
              Sir
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-sky-800">
              {language === 'hindi'
                ? 'टीचर (हिंदी Voice)'
                : language === 'hinglish'
                ? 'Teacher (Hinglish Voice)'
                : 'Teacher (English Voice)'}
            </span>
            <div className="flex items-center gap-0.5 h-3" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className={`w-0.5 h-2.5 rounded-full bg-sky-600 ${
                    isPlaying ? 'animate-voice-bar' : 'opacity-35 scale-y-50'
                  }`}
                  style={{ animationDelay: `${bar * 120}ms` }}
                />
              ))}
            </div>
          </div>
          <p className="text-[11.5px] leading-snug text-slate-700 line-clamp-3">
            {voiceCaption}
          </p>
        </div>
      </div>
    </div>
  );
}

function TypewriterText({
  text,
  delayMs,
  charIntervalMs,
  isActive,
}: {
  text: string;
  delayMs: number;
  charIntervalMs: number;
  isActive: boolean;
}) {
  const [visibleCount, setVisibleCount] = useState(isActive ? 0 : text.length);

  useEffect(() => {
    if (!isActive) {
      setVisibleCount(text.length);
      return;
    }

    setVisibleCount(0);
    let charTimer: number | null = null;
    const startTimer = window.setTimeout(() => {
      let current = 0;
      charTimer = window.setInterval(() => {
        current += 2;
        if (current >= text.length) {
          setVisibleCount(text.length);
          if (charTimer) window.clearInterval(charTimer);
        } else {
          setVisibleCount(current);
        }
      }, Math.max(12, charIntervalMs));
    }, Math.max(0, delayMs));

    return () => {
      window.clearTimeout(startTimer);
      if (charTimer) window.clearInterval(charTimer);
    };
  }, [text, delayMs, charIntervalMs, isActive]);

  const shown = text.slice(0, visibleCount);
  const isTyping = isActive && visibleCount < text.length;

  return (
    <span>
      {shown}
      {isTyping && (
        <span
          aria-hidden="true"
          className="inline-block w-1 h-3 bg-sky-600 align-middle ml-0.5"
        />
      )}
    </span>
  );
}

function AnimatedDiagramCanvas({
  visualMode,
  sceneIndex,
  cue,
}: {
  visualMode: ShortQuestion['visualMode'];
  sceneIndex: number;
  cue?: ShortQuestion['scenes'][number]['visualCue'];
}) {
  if (visualMode === 'percentage_split' || visualMode === 'chocolate_work') {
    const filledBlocks =
      sceneIndex === 0 ? 4 : sceneIndex === 1 ? 5 : sceneIndex === 2 ? 4 : 5;
    return (
      <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5">
        <div className="flex items-center justify-between text-[10.5px] text-slate-600 mb-1.5">
          <span className="font-medium">{cue?.labelA || 'Visual Units'}</span>
          <span className="font-mono-math font-semibold text-sky-800">
            {cue?.equation || `${cue?.valueA || ''} → ${cue?.valueB || ''}`}
          </span>
        </div>
        <div className="grid grid-cols-5 gap-1.5">
          {[0, 1, 2, 3, 4].map((idx) => {
            const isHighlighted = idx < filledBlocks;
            const isCut = sceneIndex >= 1 && idx === 4;
            return (
              <motion.div
                key={idx}
                initial={{ scale: 0.92, opacity: 0.7 }}
                animate={{
                  scale: isCut ? 0.94 : 1,
                  opacity: isCut && sceneIndex >= 2 ? 0.45 : 1,
                }}
                transition={{ duration: 0.25, delay: idx * 0.04 }}
                className={`h-7 rounded flex items-center justify-center font-mono-math text-xs font-semibold border ${
                  isCut
                    ? 'bg-rose-50 border-rose-300 text-rose-700 line-through'
                    : isHighlighted
                    ? 'bg-sky-50 border-sky-300 text-sky-900'
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                {idx + 1}
              </motion.div>
            );
          })}
        </div>
      </div>
    );
  }

  if (visualMode === 'venn_circles') {
    return (
      <div className="rounded-lg bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
        <svg
          viewBox="0 0 260 92"
          className="w-full max-w-[230px] h-18"
          aria-label="Syllogism Venn diagram"
        >
          <motion.circle
            cx="95"
            cy="46"
            r="38"
            fill="rgba(14,165,233,0.12)"
            stroke="#0284c7"
            strokeWidth="1.75"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.circle
            cx="82"
            cy="46"
            r="19"
            fill="rgba(16,185,129,0.18)"
            stroke="#059669"
            strokeWidth="1.75"
            initial={{ scale: 0.85 }}
            animate={{ scale: sceneIndex >= 2 ? 1.04 : 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.circle
            cx="170"
            cy="46"
            r="33"
            fill="rgba(245,158,11,0.14)"
            stroke="#d97706"
            strokeWidth="1.75"
            strokeDasharray={sceneIndex === 1 ? '4 3' : undefined}
            initial={{ x: 12 }}
            animate={{ x: 0 }}
            transition={{ duration: 0.3 }}
          />
          <text x="82" y="49" textAnchor="middle" fill="#065f46" fontSize="10" fontWeight="700">
            Pens
          </text>
          <text x="115" y="21" textAnchor="middle" fill="#075985" fontSize="9" fontWeight="600">
            Books
          </text>
          <text x="176" y="49" textAnchor="middle" fill="#92400e" fontSize="10" fontWeight="700">
            Pencils
          </text>
        </svg>
      </div>
    );
  }

  if (visualMode === 'triangle_triplet' || visualMode === 'trigo_angle') {
    return (
      <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 flex items-center justify-between gap-3">
        <svg viewBox="0 0 150 88" className="w-26 h-18 shrink-0" aria-label="Geometry triangle diagram">
          <polygon
            points="22,74 128,74 75,14"
            fill="rgba(14,165,233,0.1)"
            stroke="#0284c7"
            strokeWidth="1.8"
          />
          <line x1="22" y1="74" x2="75" y2="52" stroke="#d97706" strokeWidth="1.6" strokeDasharray="3 2" />
          <line x1="128" y1="74" x2="75" y2="52" stroke="#d97706" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="75" cy="52" r="3.5" fill="#059669" />
          <text x="75" y="11" textAnchor="middle" fill="#0f172a" fontSize="9" fontWeight="700">
            A
          </text>
          <text x="14" y="80" fill="#334155" fontSize="9" fontWeight="600">
            B
          </text>
          <text x="131" y="80" fill="#334155" fontSize="9" fontWeight="600">
            C
          </text>
          <text x="75" y="66" textAnchor="middle" fill="#065f46" fontSize="9" fontWeight="700">
            I
          </text>
        </svg>
        <div className="text-right space-y-0.5 font-mono-math min-w-0">
          <div className="text-[10px] text-slate-500">Live Ratio / Angle</div>
          <div className="text-xs sm:text-sm font-bold text-amber-700 truncate">
            {cue?.equation || `${cue?.valueA || '3-4-5'}`}
          </div>
          {cue?.labelB && (
            <div className="text-[11px] text-sky-800 truncate">
              {cue.labelB}: {cue.valueB}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (visualMode === 'circle_chord') {
    return (
      <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5 flex items-center justify-between gap-3">
        <svg viewBox="0 0 110 90" className="w-20 h-16 shrink-0" aria-label="Circle chord diagram">
          <circle cx="55" cy="45" r="36" fill="rgba(14,165,233,0.08)" stroke="#0284c7" strokeWidth="1.8" />
          <line x1="22" y1="26" x2="90" y2="60" stroke="#d97706" strokeWidth="1.8" />
          <line x1="30" y1="72" x2="78" y2="18" stroke="#059669" strokeWidth="1.8" />
          <circle cx="54" cy="43" r="3" fill="#0f172a" />
          <text x="59" y="40" fill="#0f172a" fontSize="8" fontWeight="700">
            P
          </text>
        </svg>
        <div className="text-right space-y-0.5 font-mono-math min-w-0">
          <div className="text-[10px] text-slate-500">Visual Property</div>
          <div className="text-xs sm:text-sm font-bold text-sky-800 truncate">
            {cue?.equation || 'AP × PB = CP × PD'}
          </div>
          <div className="text-[11px] text-emerald-700 truncate">
            {cue?.valueA ? `${cue.labelA}: ${cue.valueA}` : 'Radius / Chord'}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg bg-slate-50 border border-slate-200 p-2">
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-md bg-white border border-slate-200 px-2.5 py-1">
          <div className="text-[10px] text-slate-500 truncate">
            {cue?.labelA || 'Given Value'}
          </div>
          <div className="font-mono-math text-xs font-semibold text-sky-800 truncate">
            {cue?.valueA || 'Read Step'}
          </div>
        </div>
        <div className="rounded-md bg-white border border-slate-200 px-2.5 py-1">
          <div className="text-[10px] text-slate-500 truncate">
            {cue?.labelB || 'Shortcut'}
          </div>
          <div className="font-mono-math text-xs font-semibold text-amber-700 truncate">
            {cue?.valueB || cue?.equation || 'Solve Fast'}
          </div>
        </div>
      </div>
    </div>
  );
}
