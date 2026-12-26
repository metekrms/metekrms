export type LevelId = 'ilkokul' | 'ortaokul' | 'lise';

export type LabType =
  | 'fractions'
  | 'geometry'
  | 'ratio'
  | 'parabola'
  | 'atom'
  | 'ph'
  | 'states'
  | 'ohm'
  | 'projectile'
  | 'cell'
  | 'orbit'
  | 'atmosphere'
  | 'dna'
  | 'timeline'
  | 'sentence'
  | 'tense'
  | 'statistics'
  | 'algorithm'
  | 'fluid';

export interface LevelInfo {
  id: LevelId;
  title: string;
  gradesLabel: string;
  grades: number[];
  description: string;
  image: string;
  imageAlt: string;
  focusLine: string;
}

export interface Subject {
  id: string;
  levelId: LevelId;
  name: string;
  shortName: string;
  description: string;
  grades: number[];
}

export interface KeyConcept {
  term: string;
  definition: string;
  formula?: string;
}

export interface Flashcard {
  front: string;
  back: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  place: string;
  summary: string;
  impact: string;
}

export interface SentencePart {
  text: string;
  role: string;
  explanation: string;
  highlight?: boolean;
}

export interface SentenceExample {
  label: string;
  parts: SentencePart[];
  note: string;
}

export interface TenseScenario {
  tenseName: string;
  trLabel: string;
  formula: string;
  sentence: string;
  highlightedWord: string;
  turkish: string;
  usage: string;
}

export interface LabConfig {
  type: LabType;
  title: string;
  instruction: string;
  mode?: string;
  timelineEvents?: TimelineEvent[];
  sentenceExamples?: SentenceExample[];
  tenseScenarios?: TenseScenario[];
  initialParams?: Record<string, number>;
}

export interface Topic {
  id: string;
  subjectId: string;
  levelId: LevelId;
  grade: number;
  order?: number;
  unit: string;
  theme?: string;
  skills?: string[];
  valueFocus?: string;
  title: string;
  durationMinutes: number;
  summary: string;
  overview: string[];
  dailyLifeExample: string;
  curiousFact: string;
  keyConcepts: KeyConcept[];
  flashcards: Flashcard[];
  quiz: QuizQuestion[];
  lab: LabConfig;
}

export interface MaarifThemeEntry {
  id: string;
  levelId: LevelId;
  grade: number;
  subjectId: string;
  subjectName: string;
  themes: {
    order: number;
    title: string;
    focus: string;
    linkedTopicId?: string;
  }[];
}

export interface UserStudyState {
  completedIds: string[];
  bookmarkedIds: string[];
  quizScores: Record<string, { score: number; total: number }>;
  notes: Record<string, string>;
}
