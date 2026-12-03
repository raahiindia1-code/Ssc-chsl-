import { useState } from 'react';
import { CheckCircle2, Loader2, PlayCircle, PlusCircle } from 'lucide-react';
import { SPRINT_DAYS } from '../data/chslCurriculum';
import { ShortQuestion, SprintDay } from '../types/curriculum';

interface SprintRoadmapProps {
  selectedDay: number;
  selectedQuestionId: string;
  completedIds: Set<string>;
  extraQuestions?: ShortQuestion[];
  onAddDayQuestion?: (day: number, question: ShortQuestion) => void;
  onSelectDayAndQuestion: (day: number, questionId: string) => void;
}

const PHASES: SprintDay['phase'][] = [
  'Phase 1: Core Repeaters',
  'Phase 2: High-Yield Speed',
  'Phase 3: Final 2026 Blast',
];

export function SprintRoadmap({
  selectedDay,
  selectedQuestionId,
  completedIds,
  extraQuestions = [],
  onAddDayQuestion,
  onSelectDayAndQuestion,
}: SprintRoadmapProps) {
  const [isGeneratingExtra, setIsGeneratingExtra] = useState(false);
  const [extraError, setExtraError] = useState<string | null>(null);

  const activeDayObj =
    SPRINT_DAYS.find((d) => d.day === selectedDay) ?? SPRINT_DAYS[0];

  const activeDayAllQuestions = [
    ...activeDayObj.questions,
    ...extraQuestions.filter((q) => q.day === activeDayObj.day),
  ];

  const handleGenerateExtraForDay = async () => {
    if (!onAddDayQuestion || isGeneratingExtra) return;
    setIsGeneratingExtra(true);
    setExtraError(null);
    try {
      const res = await fetch('/api/generate-short', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: `SSC CHSL Day ${activeDayObj.day} (${activeDayObj.title}) — ${activeDayObj.focusSections.join(', ')}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.generated) {
        throw new Error(data.error || 'Could not generate extra exam question.');
      }
      const g = data.generated;
      const validSection = (['Quant', 'Reasoning', 'English', 'General Awareness'].includes(
        g.section
      )
        ? g.section
        : activeDayObj.focusSections[0] || 'Quant') as ShortQuestion['section'];

      const mapped: ShortQuestion = {
        id: `day${activeDayObj.day}-ai-${Date.now()}`,
        day: activeDayObj.day,
        section: validSection,
        topic: activeDayObj.title,
        title: g.title || `Day ${activeDayObj.day} Practice Question`,
        repeatCount: 15,
        yearsAsked: ['2015', '2019', '2022', '2025'],
        probability2026: g.probability2026 || 'High 2026 Expected',
        solveTimeTraditional: '50 sec',
        solveTimeTrick: '6 sec',
        visualMode:
          validSection === 'English'
            ? 'grammar_spotlight'
            : validSection === 'General Awareness'
            ? 'gk_memory_card'
            : validSection === 'Reasoning'
            ? 'number_hops'
            : 'algebra_scale',
        questionText: g.questionText,
        questionTextHi: g.questionTextHi || g.questionText,
        options: [
          g.options?.[0] ?? 'Option A',
          g.options?.[1] ?? 'Option B',
          g.options?.[2] ?? 'Option C',
          g.options?.[3] ?? 'Option D',
        ],
        optionsHi: [
          g.optionsHi?.[0] ?? g.options?.[0] ?? 'विकल्प A',
          g.optionsHi?.[1] ?? g.options?.[1] ?? 'विकल्प B',
          g.optionsHi?.[2] ?? g.options?.[2] ?? 'विकल्प C',
          g.optionsHi?.[3] ?? g.options?.[3] ?? 'विकल्प D',
        ],
        correctIndex:
          typeof g.correctIndex === 'number' && g.correctIndex >= 0 && g.correctIndex <= 3
            ? (g.correctIndex as 0 | 1 | 2 | 3)
            : 0,
        class1AnalogyHinglish: g.class1AnalogyHinglish,
        class1AnalogyHi: g.class1AnalogyHi || g.class1AnalogyHinglish,
        class1AnalogyEnglish: g.class1AnalogyEnglish,
        slowMethodSummary: g.slowMethodSummary,
        speedTrickTitle: g.speedTrickTitle,
        speedTrickFormula: g.speedTrickFormula,
        sscMindset: g.sscMindset || g.examTrap,
        sscMindsetHi: g.sscMindsetHi || g.examTrap,
        examTrap: g.examTrap,
        scenes: [
          g.scenes?.[0],
          g.scenes?.[1],
          g.scenes?.[2],
          g.scenes?.[3],
        ] as ShortQuestion['scenes'],
      };

      onAddDayQuestion(activeDayObj.day, mapped);
    } catch (err: unknown) {
      setExtraError(err instanceof Error ? err.message : 'Failed to generate question.');
    } finally {
      setIsGeneratingExtra(false);
    }
  };

  return (
    <section id="plan" className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-sky-700">
            Day 1 to Day 15 Pass Blueprint · Exam Mein Total 100 Questions (200 Marks)
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 text-balance">
            15-Day Structured Sprint — Roz 7 Questions Seekh Kar 100/100 Complete Karein
          </h2>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
            Exam mein 100 questions (25 English, 25 Reasoning, 25 Maths, 25 GA) aate hain. 15 din mein poora syllabus pakka karne ke liye roz <strong>7 Question Patterns</strong> (2 Quant + 2 Reasoning + 2 English + 1 GA) easy copy-style steps aur 10-second tricks se complete karein.
          </p>
        </div>

        <div className="text-sm text-slate-700 tabular-nums shrink-0">
          <span className="font-semibold text-slate-900">
            Active: Day {activeDayObj.day}
          </span>
          <span className="mx-2 text-slate-300">/</span>
          <span>15 Days (7 Qs/Day)</span>
        </div>
      </div>

      {/* Selected Day Question Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="text-xs text-slate-500">
              {activeDayObj.phase} · Daily Target: 7 Exam Qs (2 Math · 2 Reas · 2 Eng · 1 GA) · +{activeDayObj.targetMarks} marks
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mt-0.5">
              Day {activeDayObj.day}: {activeDayObj.title}
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="text-xs text-slate-600 max-w-sm">
              {activeDayObj.dayGoalHinglish}
            </p>
            {onAddDayQuestion && (
              <button
                type="button"
                disabled={isGeneratingExtra}
                onClick={handleGenerateExtraForDay}
                className="px-3.5 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                {isGeneratingExtra ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <PlusCircle className="w-3.5 h-3.5" />
                )}
                <span>
                  {isGeneratingExtra
                    ? 'Creating Q...'
                    : `Add +1 More Day ${activeDayObj.day} Q`}
                </span>
              </button>
            )}
          </div>
        </div>

        {extraError && (
          <p className="text-xs text-rose-600">{extraError}</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {activeDayAllQuestions.map((q, idx) => {
            const isActive = q.id === selectedQuestionId;
            const isDone = completedIds.has(q.id);
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => onSelectDayAndQuestion(activeDayObj.day, q.id)}
                className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer flex flex-col justify-between gap-2.5 ${
                  isActive
                    ? 'border-sky-500 bg-sky-50/50'
                    : 'border-slate-200 bg-slate-50/50 hover:bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>
                    Question 0{idx + 1} · {q.section}
                  </span>
                  {isDone ? (
                    <span className="flex items-center gap-1 text-emerald-700 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Done
                    </span>
                  ) : (
                    <span className="font-mono-math text-sky-700 font-medium">
                      {q.solveTimeTrick}
                    </span>
                  )}
                </div>

                <div className="text-sm font-semibold text-slate-900 leading-snug">
                  {q.title}
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
                  <span className="tabular-nums">Asked {q.repeatCount}×</span>
                  <span className="inline-flex items-center gap-1 text-sky-700 font-medium">
                    <PlayCircle className="w-3.5 h-3.5" />
                    {isActive ? 'Loaded' : 'Solve on Page'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* All 15 Days Grouped by 3 Phases */}
      <div className="space-y-6">
        {PHASES.map((phaseName, pIdx) => {
          const daysInPhase = SPRINT_DAYS.filter((d) => d.phase === phaseName);
          return (
            <div key={phaseName} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-slate-900">
                  0{pIdx + 1}. {phaseName}
                </h3>
                <span className="text-xs text-slate-500 tabular-nums">
                  Days {daysInPhase[0]?.day}–{daysInPhase[daysInPhase.length - 1]?.day}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {daysInPhase.map((d) => {
                  const dayQs = [
                    ...d.questions,
                    ...extraQuestions.filter((q) => q.day === d.day),
                  ];
                  const doneCount = dayQs.filter((q) =>
                    completedIds.has(q.id)
                  ).length;
                  const allDone =
                    dayQs.length > 0 && doneCount === dayQs.length;
                  const isCurrent = d.day === selectedDay;

                  return (
                    <button
                      key={d.day}
                      type="button"
                      onClick={() =>
                        onSelectDayAndQuestion(d.day, dayQs[0].id)
                      }
                      className={`text-left rounded-xl border p-4 transition-colors cursor-pointer flex flex-col justify-between gap-3 ${
                        isCurrent
                          ? 'border-sky-600 bg-white ring-1 ring-sky-600'
                          : allDone
                          ? 'border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50/70'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                          <span
                            className={`font-semibold ${
                              isCurrent ? 'text-sky-700' : 'text-slate-700'
                            }`}
                          >
                            Day {d.day}
                          </span>
                          <span>7 Qs Target</span>
                        </div>
                        <div className="text-sm font-semibold text-slate-900 leading-snug line-clamp-2">
                          {d.title}
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                        <span className="text-slate-500 tabular-nums">
                          {doneCount}/{dayQs.length} core Qs
                        </span>
                        <span
                          className={`font-medium ${
                            allDone
                              ? 'text-emerald-700'
                              : isCurrent
                              ? 'text-sky-700'
                              : 'text-slate-600'
                          }`}
                        >
                          {allDone ? 'Completed' : isCurrent ? 'Studying' : 'Open'}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Day 16 Exam Readiness Banner */}
        <div className="rounded-2xl border border-slate-200 bg-slate-900 text-white p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-sky-300">
              Day 16 · Official 2026 Exam Blueprint (100 Qs · 200 Marks)
            </div>
            <h3 className="text-lg sm:text-xl font-semibold">
              15-Min Sectional Timer Lock Per Subject: English (25 Q) · Reasoning (25 Q) · Quant (25 Q) · GA (25 Q)
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              In 2026, each section auto-locks after 15 minutes with −0.50 negative marking. Roz 7 questions seekh kar 15 din mein poore 100 exam questions ki speed pakki karein!
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectDayAndQuestion(15, 'd15-q2')}
            className="px-4 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Solve Day 15 Final Q
          </button>
        </div>
      </div>
    </section>
  );
}
