import { useCallback, useEffect, useMemo, useState } from 'react';
import { AiShortStudio } from './components/AiShortStudio';
import { CbtSimulator } from './components/CbtSimulator';
import { PyqAnalytics } from './components/PyqAnalytics';
import { ShortsPlayer } from './components/ShortsPlayer';
import { SprintRoadmap } from './components/SprintRoadmap';
import { SPRINT_DAYS } from './data/chslCurriculum';
import { ShortQuestion } from './types/curriculum';

const STORAGE_KEY = 'chsl_2026_sprint_completed_v1';

export default function App() {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    SPRINT_DAYS[0].questions[0].id
  );
  const [customShorts, setCustomShorts] = useState<ShortQuestion[]>([]);
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return new Set<string>(JSON.parse(saved) as string[]);
      }
    } catch {
      // Ignore storage errors
    }
    return new Set<string>();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(completedIds)));
    } catch {
      // Ignore storage errors
    }
  }, [completedIds]);

  const allBuiltInQuestions = useMemo(
    () => SPRINT_DAYS.flatMap((d) => d.questions),
    []
  );

  const activeDayObj = useMemo(
    () => SPRINT_DAYS.find((d) => d.day === selectedDay) ?? SPRINT_DAYS[0],
    [selectedDay]
  );

  const activeDayQuestions = useMemo(
    () => [
      ...activeDayObj.questions,
      ...customShorts.filter((q) => q.day === activeDayObj.day),
    ],
    [activeDayObj, customShorts]
  );

  const activeQuestion = useMemo(() => {
    const customMatch = customShorts.find((q) => q.id === selectedQuestionId);
    if (customMatch) return customMatch;
    return (
      allBuiltInQuestions.find((q) => q.id === selectedQuestionId) ??
      activeDayObj.questions[0]
    );
  }, [customShorts, allBuiltInQuestions, selectedQuestionId, activeDayObj]);

  const totalBuiltInCount = allBuiltInQuestions.length;
  const completedCount = allBuiltInQuestions.filter((q) =>
    completedIds.has(q.id)
  ).length;
  const progressPct = Math.round((completedCount / totalBuiltInCount) * 100);

  const handleMarkCompleted = useCallback((questionId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      next.add(questionId);
      return next;
    });
  }, []);

  const handleSelectDayAndQuestion = useCallback(
    (day: number, questionId: string) => {
      setSelectedDay(day);
      setSelectedQuestionId(questionId);
      const el = document.getElementById('studio');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  const handleNextQuestion = useCallback(() => {
    const idx = allBuiltInQuestions.findIndex(
      (q) => q.id === activeQuestion.id
    );
    if (idx >= 0 && idx < allBuiltInQuestions.length - 1) {
      const nextQ = allBuiltInQuestions[idx + 1];
      setSelectedDay(nextQ.day);
      setSelectedQuestionId(nextQ.id);
    } else if (customShorts.length > 0) {
      setSelectedDay(1);
      setSelectedQuestionId(allBuiltInQuestions[0].id);
    }
  }, [allBuiltInQuestions, activeQuestion.id, customShorts.length]);

  const handleLoadGeneratedShort = useCallback((q: ShortQuestion) => {
    setCustomShorts((prev) => [q, ...prev]);
    setSelectedDay(q.day);
    setSelectedQuestionId(q.id);
    const el = document.getElementById('studio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAddDayQuestion = useCallback((day: number, q: ShortQuestion) => {
    const tagged = { ...q, day };
    setCustomShorts((prev) => [...prev, tagged]);
    setSelectedDay(day);
    setSelectedQuestionId(tagged.id);
    const el = document.getElementById('studio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const currentIdx = allBuiltInQuestions.findIndex(
    (q) => q.id === activeQuestion.id
  );
  const hasNextQuestion =
    currentIdx >= 0 && currentIdx < allBuiltInQuestions.length - 1;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            CHSL 15-Day Sprint
          </a>

          {/* Zone 2: 5 Single-line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#studio"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Shorts Studio
            </a>
            <a
              href="#plan"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              15-Day Plan
            </a>
            <a
              href="#cbt-mock"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              CBT Mock
            </a>
            <a
              href="#trends"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              PYQ Trends
            </a>
            <a
              href="#ai-solver"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              AI Solver
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() =>
                handleSelectDayAndQuestion(1, SPRINT_DAYS[0].questions[0].id)
              }
              className="px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start Day 1
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-14">
        {/* Hero & 4-Column Quantitative Proof Strip */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <p className="text-xs sm:text-sm font-medium text-sky-700">
                Combined Higher Secondary (10+2) Level Examination 2026 · Exam on Day 16
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 text-balance leading-[1.12]">
                15 Din Mein SSC CHSL 2026 Pass Karne Ka PYQ Shorts Blueprint
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Built from 20 years (2006–2025) of repeated SSC CHSL questions &amp; the official 2026 15-min sectional timer pattern. Read every question in <strong className="font-semibold text-slate-800">हिंदी</strong> or English, understand SSC&apos;s 20-year examiner twist, listen to AI Hindi/Hinglish voiceover, and practice with live CBT mock tests.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4 min-w-[240px] space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Your 15-Day Readiness</span>
                <span className="font-mono-math font-semibold text-slate-900 tabular-nums">
                  {completedCount}/{totalBuiltInCount} Shorts ({progressPct}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${Math.max(4, progressPct)}%` }}
                />
              </div>
              <p className="text-[11px] text-slate-500">
                Complete Days 1–15 in order before your Day 16 exam.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs text-slate-500">Exam Mein Total</div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-semibold text-slate-900 tabular-nums">
                100 Qs
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                25 Eng · 25 Reas · 25 Math · 25 GA
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs text-slate-500">1 Din Mein Target</div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-semibold text-sky-700 tabular-nums">
                7 Qs / Day
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                15 din mein poore 100 Qs complete
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs text-slate-500">PYQ Repeat Coverage</div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-semibold text-slate-900 tabular-nums">
                78% Marks
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                2006–2025 core question families
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs text-slate-500">Exam Timer Pattern</div>
              <div className="mt-1 font-display text-xl sm:text-2xl font-semibold text-slate-900 tabular-nums">
                15m × 4
              </div>
              <div className="text-xs text-slate-600 mt-0.5">
                3–10 sec tricks · −0.50 negative
              </div>
            </div>
          </div>
        </section>

        {/* Primary Focal Anchor: Interactive 9:16 Shorts Explainer Studio */}
        <section id="studio" className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold text-slate-900">
                Interactive Shorts Explainer Studio
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                Switch between today’s high-repeat questions or click "Play AI Short" to listen & watch step-by-step.
              </p>
            </div>

            {/* Day Question Switcher */}
            <div className="flex flex-wrap items-center gap-1.5">
              {activeDayQuestions.map((q, i) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setSelectedQuestionId(q.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeQuestion.id === q.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  Day {activeDayObj.day} · Q{i + 1} ({q.section})
                </button>
              ))}
            </div>
          </div>

          <ShortsPlayer
            question={activeQuestion}
            isCompleted={completedIds.has(activeQuestion.id)}
            onMarkCompleted={handleMarkCompleted}
            onNextQuestion={handleNextQuestion}
            hasNextQuestion={hasNextQuestion}
          />
        </section>

        {/* Complete 15-Day Sprint Roadmap */}
        <SprintRoadmap
          selectedDay={selectedDay}
          selectedQuestionId={activeQuestion.id}
          completedIds={completedIds}
          extraQuestions={customShorts}
          onAddDayQuestion={handleAddDayQuestion}
          onSelectDayAndQuestion={handleSelectDayAndQuestion}
        />

        {/* Official 2026 Sectional CBT Simulator */}
        <CbtSimulator onWatchShort={handleSelectDayAndQuestion} />

        {/* 20-Year PYQ Repeat Trends & 2026 Weightage */}
        <PyqAnalytics onJumpToQuestion={handleSelectDayAndQuestion} />

        {/* Custom AI PYQ-to-Short Generator */}
        <AiShortStudio onLoadGeneratedShort={handleLoadGeneratedShort} />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>
            SSC CHSL (10+2) 2026 · 15-Day PYQ & AI Shorts Crash Course
          </span>
          <div className="flex items-center gap-5">
            <a href="#studio" className="hover:text-slate-900 transition-colors">
              Shorts Studio
            </a>
            <a href="#plan" className="hover:text-slate-900 transition-colors">
              15-Day Plan
            </a>
            <a href="#cbt-mock" className="hover:text-slate-900 transition-colors">
              CBT Mock
            </a>
            <a href="#trends" className="hover:text-slate-900 transition-colors">
              PYQ Trends
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
