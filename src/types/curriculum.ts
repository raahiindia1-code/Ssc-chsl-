export type ExamSection = 'Quant' | 'Reasoning' | 'English' | 'General Awareness';

export type VisualMode =
  | 'percentage_split'
  | 'chocolate_work'
  | 'algebra_scale'
  | 'profit_tag'
  | 'number_hops'
  | 'venn_circles'
  | 'alphabet_ruler'
  | 'triangle_triplet'
  | 'circle_chord'
  | 'grammar_spotlight'
  | 'gk_memory_card'
  | 'speed_train'
  | 'trigo_angle'
  | 'mirror_flip'
  | 'ci_tree';

export type StudyLanguage = 'hinglish' | 'hindi' | 'english';

export interface ShortScene {
  stageLabel: string;
  headline: string;
  boardLines: string[];
  highlightPill: string;
  hinglishVoice: string;
  hindiVoice?: string;
  englishVoice: string;
  visualCue?: {
    labelA?: string;
    valueA?: string;
    labelB?: string;
    valueB?: string;
    equation?: string;
    stepHighlight?: number;
  };
}

export interface ShortQuestion {
  id: string;
  day: number;
  section: ExamSection;
  topic: string;
  title: string;
  repeatCount: number;
  yearsAsked: string[];
  probability2026: string;
  solveTimeTraditional: string;
  solveTimeTrick: string;
  visualMode: VisualMode;
  questionText: string;
  questionTextHi: string;
  options: [string, string, string, string];
  optionsHi: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  class1AnalogyHinglish: string;
  class1AnalogyHi: string;
  class1AnalogyEnglish: string;
  slowMethodSummary: string;
  speedTrickTitle: string;
  speedTrickFormula: string;
  sscMindset: string;
  sscMindsetHi: string;
  examTrap: string;
  scenes: [ShortScene, ShortScene, ShortScene, ShortScene];
}

export interface SprintDay {
  day: number;
  phase: 'Phase 1: Core Repeaters' | 'Phase 2: High-Yield Speed' | 'Phase 3: Final 2026 Blast';
  title: string;
  subtitle: string;
  targetMarks: number;
  estimatedMinutes: number;
  focusSections: ExamSection[];
  dayGoalHinglish: string;
  questions: ShortQuestion[];
}

export interface PyqTrendTopic {
  id: string;
  section: ExamSection;
  topic: string;
  repeatCount20Y: number;
  avgQuestionsPerShift: string;
  expected2026Marks: number;
  trickSummary: string;
  linkedDay: number;
  linkedQuestionId: string;
}
