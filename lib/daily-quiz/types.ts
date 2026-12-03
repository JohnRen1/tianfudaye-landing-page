export type QuizKind = "choice" | "judge" | "blank";

export type DailyQuestion = {
  id: string;
  kind: QuizKind;
  text: string;
  options?: string[];
  answer?: number;
  answerText?: string;
  basis?: string;
};

export type DailyAssignee = {
  userId: string;
  name: string;
  username: string;
  phone: string;
  passwordHash?: string;
};

export type DailyQuiz = {
  id: string;
  requirement_id: string | null;
  publish_date: string;
  title: string;
  content: string;
  pass_count: number;
  due_date: string | null;
  requirementId?: string;
  assignees?: DailyAssignee[];
  questions: DailyQuestion[];
};

export type Submission = {
  quiz_id: string;
  name: string;
  phone: string;
  score: number;
  total: number;
  wrong_count: number;
  duration_seconds: number;
  answers: Array<{ questionId: string; value: number | string }>;
};

export function normalizeBlank(value: string): string {
  return value.trim().replace(/\s+/g, "");
}

export function answerMatches(question: DailyQuestion, value: unknown): boolean {
  if (question.kind === "blank") {
    return typeof value === "string" && normalizeBlank(value) === normalizeBlank(question.answerText ?? "");
  }
  return typeof value === "number" && value === question.answer;
}

export function answerLabel(question: DailyQuestion): string {
  if (question.kind === "blank") return question.answerText ?? "";
  if (question.kind === "judge") return question.options?.[question.answer ?? 0] ?? "";
  return String.fromCharCode(65 + (question.answer ?? 0));
}

export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}
