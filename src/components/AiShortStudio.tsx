import { useState } from 'react';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { ShortQuestion } from '../types/curriculum';

interface AiShortStudioProps {
  onLoadGeneratedShort: (question: ShortQuestion) => void;
}

const QUICK_2026_PROMPTS = [
  'Boat and Stream upstream vs downstream shortcut',
  'Simple Interest doubling in 8 years trick',
  'Age Ratio after 5 years cross-product trick',
  'Direct to Indirect Speech reporting verb trick',
  'Important Five-Year Plans & Mahalanobis Model GK',
];

export function AiShortStudio({ onLoadGeneratedShort }: AiShortStudioProps) {
  const [topic, setTopic] = useState('');
  const [customQuestion, setCustomQuestion] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async (presetTopic?: string) => {
    const activeTopic = presetTopic ?? topic;
    if (!activeTopic.trim() && !customQuestion.trim()) {
      setErrorMsg('Please enter a topic or paste a question first.');
      return;
    }

    setIsGenerating(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/generate-short', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: activeTopic.trim(),
          customQuestion: customQuestion.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.generated) {
        throw new Error(data.error || 'Could not generate Short.');
      }

      const g = data.generated;
      const validSection = (['Quant', 'Reasoning', 'English', 'General Awareness'].includes(
        g.section
      )
        ? g.section
        : 'Quant') as ShortQuestion['section'];

      const mapped: ShortQuestion = {
        id: `ai-${Date.now()}`,
        day: 15,
        section: validSection,
        topic: activeTopic || g.title,
        title: g.title || 'Custom 2026 Explainer Short',
        repeatCount: 16,
        yearsAsked: ['2014', '2018', '2022', '2025'],
        probability2026: g.probability2026 || 'High 2026 Expected',
        solveTimeTraditional: '55 sec',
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

      onLoadGeneratedShort(mapped);
    } catch (err: unknown) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to create AI explainer short.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section
      id="ai-solver"
      className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-sky-700">
            Custom PYQ-to-Short Studio · Powered by Gemini AI Voice & Step Boards
          </p>
          <h2 className="text-2xl font-semibold text-slate-900 text-balance">
            Kisi Bhi Sawal Ka Copy-Style Explainer Short Banao
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Paste any tough SSC CHSL PYQ or pick a 2026 expected topic below. We will turn it into a 4-step white-page Short showing every calculation vertically step-by-step, a 10-second shortcut, and Hindi/Hinglish/English AI voiceover.
          </p>
        </div>
      </div>

      {/* Quick Topic Generator Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs text-slate-500 mr-1">Instant 2026 Topics:</span>
        {QUICK_2026_PROMPTS.map((preset) => (
          <button
            key={preset}
            type="button"
            disabled={isGenerating}
            onClick={() => {
              setTopic(preset);
              setCustomQuestion('');
              handleGenerate(preset);
            }}
            className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-sky-50 hover:border-sky-300 text-xs font-medium text-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            {preset}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5 space-y-1.5">
          <label
            htmlFor="topic-input"
            className="block text-xs font-medium text-slate-700"
          >
            Topic Name (for a 2026 Expected Question)
          </label>
          <input
            id="topic-input"
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Discount successive 20% and 10%, or River-Boat"
            className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="lg:col-span-5 space-y-1.5">
          <label
            htmlFor="custom-q-input"
            className="block text-xs font-medium text-slate-700"
          >
            Or Paste Your Exact PYQ Question (Optional)
          </label>
          <input
            id="custom-q-input"
            type="text"
            value={customQuestion}
            onChange={(e) => setCustomQuestion(e.target.value)}
            placeholder="Paste any Quant, Reasoning, English, or GK question..."
            className="w-full h-11 px-3.5 rounded-lg border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <div className="lg:col-span-2 flex items-end">
          <button
            type="button"
            disabled={isGenerating}
            onClick={() => handleGenerate()}
            className="w-full h-11 px-4 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Building...</span>
              </>
            ) : (
              <>
                <Wand2 className="w-4 h-4" />
                <span>Create Short</span>
              </>
            )}
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-lg bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs text-rose-800 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </section>
  );
}
