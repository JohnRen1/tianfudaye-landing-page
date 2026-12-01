export type QuestionType = "单选" | "多选" | "计算" | "综合";

export type Question = {
  id: string;
  bank: string;
  subject: string;
  chapterNo: number;
  chapter: string;
  type: QuestionType;
  tag: string;
  num: string;
  sub: number;
  material: string;
  stem: string;
  options: string[];
  answer: string[];
  explanation: string;
  page: number | null;
  source: string;
};

export type ChapterMeta = { no: number; name: string; count: number };
export type SubjectMeta = { name: string; count: number; chapters: ChapterMeta[] };
export type BankMeta = { name: string; count: number; subjects: SubjectMeta[] };

export type Bank = {
  version: string;
  sources: string[];
  total: number;
  banks: BankMeta[];
  questions: Question[];
};

export type Mode = "practice" | "mock";

/** 题目 id → 选中的选项字母 */
export type Answers = Record<string, string[]>;

export type Attempt = {
  id: string;
  mode: Mode;
  name: string;
  subject: string;
  scope: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  score: number;
  durationSeconds: number;
  submittedAt: string;
  byType?: Array<{ type: QuestionType; total: number; correct: number }>;
};

export type Grade = {
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  score: number;
  byType: Array<{ type: QuestionType; total: number; correct: number }>;
  wrongIds: string[];
};

export const QUESTION_TYPES: QuestionType[] = ["单选", "多选", "计算", "综合"];
