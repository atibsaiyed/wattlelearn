export type YearLevel = 3 | 5 | 7 | 9;

export type QuizDomain = 'reading' | 'conventions' | 'numeracy';
export type Domain = QuizDomain | 'writing';

export type Difficulty = 1 | 2 | 3; // 1 = Foundation/Developing, 2 = Core/Strong, 3 = Challenge/Exceeding

export type ProficiencyLevel =
  | 'exceeding'
  | 'strong'
  | 'developing'
  | 'support';

export type QuestionKind = 'mcq' | 'numeric_input' | 'spot_error';

export interface Passage {
  id: string;
  title: string;
  genre: 'Narrative' | 'Informative' | 'Persuasive' | 'Poem';
  paragraphs: string[];
  authorNote?: string;
}

export interface BaseQuestion {
  id: string;
  year: YearLevel;
  domain: QuizDomain;
  topic: string;
  difficulty: Difficulty;
  prompt: string;
  explanation: string;
  tip?: string;
  // Reading questions may reference a passage
  passageId?: string;
  // Year 7 & 9 numeracy calculator policy
  calculatorAllowed?: boolean;
  // Optional simple data visual rendered inline
  table?: {
    headers: string[];
    rows: string[][];
    caption?: string;
  };
  barChart?: {
    title: string;
    unit?: string;
    items: { label: string; value: number; color?: string }[];
  };
  diagram?: MathDiagram;
}

export type MathDiagram =
  | {
      kind: 'fraction_bar';
      total: number;
      shaded: number;
      label?: string;
    }
  | {
      kind: 'clock';
      hour: number; // 1-12
      minute: number; // 0-59
      caption?: string;
    }
  | {
      kind: 'rectangle_dims';
      widthLabel: string;
      heightLabel: string;
      caption?: string;
    }
  | {
      kind: 'triangle_angles';
      angleA: string;
      angleB: string;
      angleC: string;
      caption?: string;
    }
  | {
      kind: 'number_line';
      min: number;
      max: number;
      step: number;
      marker?: number;
      markerLabel?: string;
    };

export interface McqQuestion extends BaseQuestion {
  kind: 'mcq';
  options: string[];
  correctIndex: number;
}

export interface NumericInputQuestion extends BaseQuestion {
  kind: 'numeric_input';
  answer: string; // canonical numeric/short string
  acceptedAnswers?: string[];
  unitPrefix?: string;
  unitSuffix?: string;
  placeholder?: string;
}

export interface SpotErrorQuestion extends BaseQuestion {
  kind: 'spot_error';
  sentenceWords: string[]; // tokens displayed as tappable chips
  errorIndex: number; // index of misspelled word
  correction: string; // correct spelling shown after answer
}

export type Question = McqQuestion | NumericInputQuestion | SpotErrorQuestion;

export type WritingGenre = 'Narrative' | 'Persuasive';

export interface WritingPrompt {
  id: string;
  yearBand: '3-5' | '7-9';
  genre: WritingGenre;
  title: string;
  stimulus: string;
  scaffoldingTips: string[];
  targetWords: Record<YearLevel, { min: number; max: number }>;
}

export interface WritingCriterion {
  id: string;
  label: string;
  description: string;
  maxScore: number;
  genres: ('Narrative' | 'Persuasive')[];
}

export interface SavedWritingDraft {
  id: string;
  promptId: string;
  year: YearLevel;
  genre: WritingGenre;
  title: string;
  planText: string;
  draftText: string;
  wordCount: number;
  selfScores: Record<string, number>;
  totalScore: number;
  maxPossible: number;
  updatedAt: string;
}

export interface QuizSessionConfig {
  mode: 'quick' | 'adaptive' | 'mock' | 'daily' | 'mistakes';
  domain: QuizDomain | 'mixed';
  year: YearLevel;
  title: string;
  durationSeconds?: number; // timed mock mode
  questionIds?: string[];
}

export interface AnsweredItem {
  questionId: string;
  domain: QuizDomain;
  difficulty: Difficulty;
  topic: string;
  correct: boolean;
  userAnswer: string;
  timeMs: number;
}

export interface DomainStats {
  answered: number;
  correct: number;
  weightedScore: number; // rewards higher-difficulty accuracy
  weightedMax: number;
  lastPracticed?: string;
}

export interface CompletedSession {
  id: string;
  date: string;
  year: YearLevel;
  domain: QuizDomain | 'mixed';
  mode: QuizSessionConfig['mode'];
  title: string;
  total: number;
  correct: number;
  xpEarned: number;
  proficiency: ProficiencyLevel;
}

export interface ProgressState {
  year: YearLevel;
  studentName: string;
  xp: number;
  dailyGoal: number; // questions per day
  todayKey: string;
  todayCount: number;
  streak: number;
  lastStreakDate: string | null;
  domainStats: Record<YearLevel, Record<QuizDomain, DomainStats>>;
  mistakeIds: string[];
  masteredIds: string[];
  earnedBadgeIds: string[];
  writingDrafts: SavedWritingDraft[];
  recentSessions: CompletedSession[];
  mockCompletedCount: number;
  perfectQuizCount: number;
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  onboardingComplete: boolean;
}

export type TabRoute = 'home' | 'practice' | 'write' | 'progress' | 'parents';

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  bg: string;
  check: (p: ProgressState) => boolean;
}
