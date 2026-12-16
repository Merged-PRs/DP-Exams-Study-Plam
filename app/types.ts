export type CertId = 'dp700' | 'dp800';

export type NavPage =
  | 'Overview'
  | 'Study Plan'
  | 'Syllabus'
  | 'Notes'
  | 'Labs & Projects'
  | 'Question Bank'
  | 'Daily Quiz'
  | 'Mock Exam'
  | 'Progress & Analytics'
  | 'Resources';

export type Group = {
  name: string;
  skills: string[];
};

export type Domain = {
  id: string;
  title: string;
  weight: string;
  groups: Group[];
};

export type StudyDay = {
  day: number;
  date: string;
  title: string;
  topics: string[];
  lab: string;
  mins: number;
  domain: string;
};

export type Question = {
  id: string;
  domain: 'D1' | 'D2' | 'D3' | string;
  topic: string;
  bullet?: string;
  moduleId?: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  takeaway?: string;
  docsUrl: string;
  difficulty: 'Core' | 'Applied' | string;
};

export type SkillGuide = {
  overview: string;
  why: string;
  code: string;
  explain: string;
  trap: string;
  scenario: string;
  docs?: string[];
  bullet?: string;
  moduleId?: string;
  needsVerify?: boolean;
};

export type Lesson = {
  key: string;
  match: RegExp;
  title: string;
  level: string;
  overview: string;
  why: string;
  code: string;
  explain: string;
  trap: string;
  scenario: string;
  cheat: string[];
  compare: string[][];
  doc: string[];
  selfCheck?: { prompt: string; answer: string };
};

export type ResourcePath = {
  d: string;
  title: string;
  time: string;
  url: string;
  modules: [string, string][];
};

export type VideoResource = {
  label: string;
  by: string;
  note: string;
  url: string;
  tag: string;
};

export type LabProgress = {
  startedAt?: string;
  lastAttempt?: string;
  completedAt?: string;
  completedSteps: string[];
  attemptedExercises: string[];
  quizScore: number | null;
};

export type SavedLabProgress = Record<string, LabProgress>;

export type ScoreEntry = {
  date: string;
  mode: 'daily' | 'mock' | 'bank';
  percent: number;
  correct: number;
  total: number;
  domainBreakdown?: Record<string, { correct: number; total: number }>;
};

export type SavedProgress = {
  done: string[];
  understood: string[];
  bookmarked: string[];
  scores: number[];
  scoreHistory?: ScoreEntry[];
  missedIds?: string[];
  examDate: string;
  hours: number;
  streak: number;
  planDates?: Record<string, string>;
  activityDates?: string[];
};

export type CertificationMeta = {
  id: CertId;
  code: string;
  title: string;
  shortTitle: string;
  examTitle: string;
  subtitle: string;
  passingScore: number;
  mockDurationMinutes: number;
  mockQuestionCount: number;
  domainMix: [number, number, number];
  studyGuideUrl: string;
  examPageUrl: string;
  practiceAssessmentUrl: string;
  practiceAssessmentNote: string;
  examSandboxUrl: string;
  syllabusCheckedDate: string;
  storageKey: string;
  labsStorageKey: string;
  defaultTopic: string;
  beginnerTopic: string;
  flagshipLabTopic: string;
  storageNote: string;
};
