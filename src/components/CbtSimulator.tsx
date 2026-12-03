import { useEffect, useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Clock, PlayCircle, RefreshCw, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { SPRINT_DAYS } from '../data/chslCurriculum';
import { ExamSection, ShortQuestion } from '../types/curriculum';

interface CbtSimulatorProps {
  onWatchShort: (day: number, questionId: string) => void;
}

const SECTION_TABS: Array<'All Daily Mix' | ExamSection> = [
  'All Daily Mix',
  'Quant',
  'Reasoning',
  'English',
  'General Awareness',
];

export function CbtSimulator({ onWatchShort }: CbtSimulatorProps) {
  const [selectedDayNum, setSelectedDayNum] = useState<number>(1);
  const [section, setSection] = useState<'All Daily Mix' | ExamSection>('All Daily Mix');
  const [cbtLang, setCbtLang] = useState<'hi' | 'en'>('hi');
  const [activeIndex, setActiveIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const dayObj = useMemo(
    () => SPRINT_DAYS.find((d) => d.day === selectedDayNum) ?? SPRINT_DAYS[0],
    [selectedDayNum]
  );

  const questions = useMemo<ShortQuestion[]>(() => {
    const list = dayObj.questions;
    if (section === 'All Daily Mix') return list;
    const filtered = list.filter((q) => q.section === section);
    return filtered.length > 0 ? filtered : list;
  }, [dayObj, section]);

  useEffect(() => {
    setActiveIndex(0);
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(15 * 60);
    setTimerRunning(false);
  }, [selectedDayNum, section]);

  useEffect(() => {
    if (!timerRunning || submitted) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setSubmitted(true);
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, submitted]);

  const scoreSummary = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of questions) {
      const ans = answers[q.id];
      if (ans === undefined) continue;
      if (ans === q.correctIndex) correct++;
      else wrong++;
    }
    const netMarks = correct * 2 - wrong * 0.5;
    return {
      correct,
      wrong,
      unattempted: questions.length - correct - wrong,
      netMarks,
      maxMarks: questions.length * 2,
    };
  }, [questions, answers]);

  const currentQ = questions[activeIndex] ?? questions[0];
  if (!currentQ) return null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const handleSelectAnswer = (optIdx: number) => {
    if (submitted) return;
    if (!timerRunning) setTimerRunning(true);
    setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setSecondsLeft(15 * 60);
    setTimerRunning(false);
    setActiveIndex(0);
  };

  const qText =
    cbtLang === 'hi'
      ? currentQ.questionTextHi || currentQ.questionText
      : currentQ.questionText;
  const opts =
    cbtLang === 'hi'
      ? currentQ.optionsHi || currentQ.options
      : currentQ.options;

  return (
    <section
      id="cbt-mock"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-sky-700">
            Daily Mock Test (Day {selectedDayNum} / 15) · 15-Min Sectional Timer · +2 / −0.50 Marking
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
            Official Exam Daily Mock Test (हिंदी & English)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-mono-math text-sm font-semibold text-slate-900 tabular-nums">
            <Clock className="w-4 h-4 text-sky-600" />
            <span>
              {mins}:{secs}
            </span>
          </div>

          <div className="flex items-center gap-0.5 p-0.5 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setCbtLang('hi')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                cbtLang === 'hi'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              हिंदी
            </button>
            <button
              type="button"
              onClick={() => setCbtLang('en')}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                cbtLang === 'en'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
          </div>
        </div>
      </div>

      {/* Day Selector Ribbon */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        <span className="text-xs font-semibold text-slate-700 shrink-0 inline-flex items-center gap-1">
          <Calendar className="w-3.5 h-3.5 text-sky-600" />
          <span>Select Mock Day:</span>
        </span>
        {SPRINT_DAYS.map((d) => (
          <button
            key={d.day}
            type="button"
            onClick={() => setSelectedDayNum(d.day)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedDayNum === d.day
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
            }`}
          >
            Day {d.day} ({d.questions.length} Qs)
          </button>
        ))}
      </div>

      {/* Section Filter Tabs & Action Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {SECTION_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSection(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                section === tab
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
          {!submitted ? (
            <button
              type="button"
              onClick={() => {
                setSubmitted(true);
                setTimerRunning(false);
              }}
              className="px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium cursor-pointer"
            >
              Submit & Check Score
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Retake Mock Test</span>
            </button>
          )}
        </div>
      </div>

      {/* Question Palette + Active Question Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Day {selectedDayNum} · Question {activeIndex + 1} of {questions.length} · {currentQ.section} ·{' '}
              {currentQ.topic}
            </span>
            <button
              type="button"
              onClick={() => onWatchShort(currentQ.day, currentQ.id)}
              className="text-sky-700 font-medium inline-flex items-center gap-1 hover:underline cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Watch Video Solution</span>
            </button>
          </div>

          <p className="text-[15px] sm:text-base font-medium text-slate-900 leading-relaxed">
            {qText}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {opts.map((opt, idx) => {
              const picked = answers[currentQ.id] === idx;
              const isCorrect = idx === currentQ.correctIndex;

              let style =
                'bg-white border-slate-200 text-slate-800 hover:border-sky-300';
              if (submitted) {
                if (isCorrect) {
                  style =
                    'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold';
                } else if (picked && !isCorrect) {
                  style = 'bg-rose-50 border-rose-300 text-rose-900';
                }
              } else if (picked) {
                style = 'bg-sky-50 border-sky-500 text-sky-900 font-medium';
              }

              return (
                <button
                  key={`${currentQ.id}-cbt-${idx}`}
                  type="button"
                  onClick={() => handleSelectAnswer(idx)}
                  className={`min-h-[42px] px-3.5 py-2 rounded-lg border text-left text-sm transition-colors flex items-center justify-between gap-2 cursor-pointer ${style}`}
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <span className="font-mono-math text-xs text-slate-500 shrink-0">
                      ({String.fromCharCode(65 + idx)})
                    </span>
                    <span className="truncate">{opt}</span>
                  </span>
                  {submitted && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  )}
                  {submitted && picked && !isCorrect && (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {submitted && (
            <div className="rounded-lg bg-white border border-slate-200 p-3 text-xs text-slate-700 space-y-1">
              <div className="font-semibold text-slate-900 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>10-Sec Trick: {currentQ.speedTrickTitle}</span>
              </div>
              <div className="font-mono-math text-sky-800">
                {currentQ.speedTrickFormula}
              </div>
              <p className="text-slate-600">
                {cbtLang === 'hi' ? currentQ.sscMindsetHi : currentQ.sscMindset}
              </p>
            </div>
          )}

          <div className="flex items-center justify-between pt-1">
            <button
              type="button"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 disabled:opacity-40 cursor-pointer"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={activeIndex === questions.length - 1}
              onClick={() =>
                setActiveIndex((i) => Math.min(questions.length - 1, i + 1))
              }
              className="px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium disabled:opacity-40 cursor-pointer"
            >
              Save & Next
            </button>
          </div>
        </div>

        {/* Question Palette & Live Scoreboard */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-white p-4 space-y-4">
          <div className="text-xs font-semibold text-slate-800">
            Day {selectedDayNum} Question Palette
          </div>

          <div className="grid grid-cols-6 gap-2">
            {questions.map((q, idx) => {
              const ans = answers[q.id];
              const isCurr = idx === activeIndex;
              let cell = 'bg-slate-100 text-slate-700 border-slate-200';
              if (submitted) {
                if (ans === q.correctIndex) {
                  cell = 'bg-emerald-100 text-emerald-900 border-emerald-300';
                } else if (ans !== undefined) {
                  cell = 'bg-rose-100 text-rose-900 border-rose-300';
                }
              } else if (ans !== undefined) {
                cell = 'bg-sky-600 text-white border-sky-600';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`h-9 rounded-lg border font-mono-math text-xs font-semibold transition-colors cursor-pointer ${cell} ${
                    isCurr ? 'ring-2 ring-slate-900' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {submitted ? (
            <div className="rounded-xl bg-slate-900 text-white p-4 space-y-2">
              <div className="text-xs text-sky-300 font-medium">
                Day {selectedDayNum} Mock Result (with −0.50 Negative)
              </div>
              <div className="font-display text-2xl font-bold tabular-nums">
                {scoreSummary.netMarks} / {scoreSummary.maxMarks} Marks
              </div>
              <div className="text-xs text-slate-300 flex items-center gap-3 tabular-nums">
                <span>Right: {scoreSummary.correct}</span>
                <span>Wrong: {scoreSummary.wrong}</span>
                <span>Skipped: {scoreSummary.unattempted}</span>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-600 leading-relaxed">
              Select any Day (1 to 15) above to take its official daily mock test with 15-minute sectional timer and negative marking.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
