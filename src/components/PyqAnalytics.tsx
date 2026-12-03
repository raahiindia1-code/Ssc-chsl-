import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  OFFICIAL_2026_PATTERN_FACTS,
  PYQ_TRENDS_20_YEARS,
  SECTION_WEIGHTAGE_2026,
} from '../data/pyqTrends';
import { ExamSection } from '../types/curriculum';

interface PyqAnalyticsProps {
  onJumpToQuestion: (day: number, questionId: string) => void;
}

const SECTION_FILTERS: Array<'All' | ExamSection> = [
  'All',
  'Quant',
  'Reasoning',
  'English',
  'General Awareness',
];

export function PyqAnalytics({ onJumpToQuestion }: PyqAnalyticsProps) {
  const [sectionFilter, setSectionFilter] = useState<'All' | ExamSection>('All');
  const [imgFailed, setImgFailed] = useState(false);

  const filteredTopics =
    sectionFilter === 'All'
      ? PYQ_TRENDS_20_YEARS
      : PYQ_TRENDS_20_YEARS.filter((t) => t.section === sectionFilter);

  const maxRepeats = Math.max(...PYQ_TRENDS_20_YEARS.map((t) => t.repeatCount20Y));

  return (
    <section id="trends" className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <p className="text-xs font-medium text-sky-700">
              Official 2026 Scheme & 2006–2025 Pattern Mining
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 text-balance">
              SSC CHSL 2026 Exam Pattern & 20-Year Repeated Topics
            </h2>
            <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-2xl">
              Per the 2026 Notification (Para 13.8), Tier-I now enforces a strict 15-minute sectional timer per subject with English & Hindi question options. Around 78% of Tier-I marks come from 18 recurring PYQ families.
            </p>
          </div>

          {/* Official 2026 Tier-1 Marks & 15-Min Sectional Timer Table */}
          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-800">
                Official 2026 Tier-I Scheme (100 Qs · 200 Marks · 60 Mins)
              </span>
              <span className="text-xs text-rose-700 font-medium tabular-nums">
                +2 Correct / −0.50 Negative
              </span>
            </div>
            <div className="divide-y divide-slate-100">
              {SECTION_WEIGHTAGE_2026.map((row) => (
                <div
                  key={row.section}
                  className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-sm"
                >
                  <div className="font-medium text-slate-900">
                    {row.part}: {row.section}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-600 tabular-nums">
                    <span>{row.questions} Qs · {row.marks} Marks</span>
                    <span className="text-sky-700 font-medium">
                      {row.topRepeatShare}
                    </span>
                    <span className="font-mono-math font-semibold text-slate-900">
                      {row.sectionalTimerMin}m lock
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 space-y-1">
              <div>
                <span className="font-semibold text-slate-800">Tier-II (Para 13.9): </span>
                {OFFICIAL_2026_PATTERN_FACTS.tier2Overview}
              </div>
              <div>
                <span className="font-semibold text-slate-800">Typing/Skill Test: </span>
                {OFFICIAL_2026_PATTERN_FACTS.typingRule}
              </div>
            </div>
          </div>
        </div>

        {/* Pattern Atlas Visual Card */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col">
          <div className="relative flex-1 min-h-[240px] bg-slate-100">
            {!imgFailed ? (
              <img
                src="/src/assets/images/chsl_pattern_atlas_1796128489668.jpg"
                alt="SSC CHSL 20-Year PYQ Geometric and Data Pattern Atlas"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-slate-100 to-sky-50">
                <div className="text-sm font-semibold text-slate-900">
                  20-Year PYQ Pattern Atlas
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  18 Core Question Families · 2006–2025 Shift Analysis
                </p>
              </div>
            )}
          </div>
          <div className="p-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span>2006–2025 PYQ Frequency Distribution</span>
            <span className="font-mono-math font-semibold text-slate-900">
              15-Day 80/20 Focus
            </span>
          </div>
        </div>
      </div>

      {/* Interactive PYQ Frequency Explorer */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">
              Top 18 Most Repeated Topics (2006–2025)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any topic to jump straight into its Shorts Explainer Video and 10-second trick.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
            {SECTION_FILTERS.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSectionFilter(sec)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sectionFilter === sec
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredTopics.map((item) => {
            const widthPct = Math.round((item.repeatCount20Y / maxRepeats) * 100);
            return (
              <div
                key={item.id}
                className="py-3.5 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center"
              >
                <div className="lg:col-span-4 space-y-0.5">
                  <div className="text-xs text-slate-500">
                    {item.section} · {item.avgQuestionsPerShift} / shift · +{item.expected2026Marks} marks
                  </div>
                  <div className="text-sm font-semibold text-slate-900">
                    {item.topic}
                  </div>
                </div>

                <div className="lg:col-span-3 flex items-center gap-3">
                  <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-sky-600"
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                  <span className="font-mono-math text-xs font-semibold text-slate-800 w-16 text-right tabular-nums">
                    {item.repeatCount20Y}× PYQ
                  </span>
                </div>

                <div className="lg:col-span-3 text-xs text-slate-600 leading-relaxed">
                  {item.trickSummary}
                </div>

                <div className="lg:col-span-2 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onJumpToQuestion(item.linkedDay, item.linkedQuestionId)
                    }
                    className="px-3 py-1.5 rounded-lg border border-slate-200 hover:border-sky-400 hover:bg-sky-50 text-xs font-medium text-slate-800 inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Day {item.linkedDay} Short</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-sky-600" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
