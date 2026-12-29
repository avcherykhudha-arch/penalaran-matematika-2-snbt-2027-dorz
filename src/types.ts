export type AppScreen = 'cover' | 'practice' | 'tryout' | 'results';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type BinaryChoice = 'Mungkin' | 'Tidak Mungkin';

export type DiagramId = 'lamp-shadow' | 'city-map' | 'locomotive-wheels';

export type QuestionDiagramId = 'wheel-sector';

export interface QuestionOption {
  key: OptionKey;
  label: string;
}

export interface MatrixRow {
  id: string;
  statement: string;
  correct: BinaryChoice;
}

export interface MatrixOptionMapping {
  key: OptionKey;
  values: [BinaryChoice, BinaryChoice, BinaryChoice];
}

export interface ExplanationStep {
  title: string;
  content: string;
}

export interface Question {
  id: number;
  groupId: string;
  topic: string;
  subtopic: string;
  format: 'multiple-choice' | 'matrix-choice';
  prompt: string;
  promptDiagram?: QuestionDiagramId;
  options: QuestionOption[];
  correctAnswer: OptionKey;
  matrixRows?: MatrixRow[];
  matrixHeader?: [string, string];
  matrixMappings?: MatrixOptionMapping[];
  formalExplanation: ExplanationStep[];
  formalConclusion: string;
  quickExplanation: string[];
  quickTrapNote: string;
  /** Simulated 2PL IRT discrimination parameter (a > 0) */
  irtA: number;
  /** Simulated 2PL IRT difficulty parameter (b in [-2.5, 2.5]) */
  irtB: number;
}

export interface StimulusGroup {
  id: string;
  code: string;
  title: string;
  topic: string;
  questionIds: number[];
  stimulusType: string;
  paragraphs: string[];
  diagram?: DiagramId;
  diagramCaption?: string;
  headerQuote: string;
  footerQuote: string;
}

export interface TryOutResultSummary {
  completedAt: string;
  mode: 'practice' | 'tryout';
  timeSpentSeconds: number;
  irtScore: number;
  theta: number;
  thetaSE: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
}

export interface PersistedProgress {
  version: number;
  activeScreen: AppScreen;
  activeGroupIndex: number;
  practiceAnswers: Record<number, OptionKey>;
  tryoutAnswers: Record<number, OptionKey>;
  doubtfulIds: number[];
  revealedExplanations: number[];
  activeExplanationTab: Record<number, 'formal' | 'kilat'>;
  tryoutRemainingSeconds: number;
  tryoutStarted: boolean;
  tryoutSubmitted: boolean;
  lastResult: TryOutResultSummary | null;
}

export interface TopicStat {
  topic: string;
  correct: number;
  total: number;
  accuracyPercent: number;
  avgDifficulty: number;
  recommendation: string;
}

export interface IRTAnalysisResult {
  irtScore: number;
  theta: number;
  thetaSE: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  levelLabel: string;
  summaryText: string;
  topicStats: TopicStat[];
}
