import { createServiceClient } from "@/lib/supabase";
import { personStamp } from "./roster";
import type { DailyQuestion, DailyQuiz } from "./types";

const BUCKET = "daily-quiz";
const QUIZ_DIR = "quizzes";
const SUBMISSION_DIR = "submissions";

/** 下发给浏览器的题目：不含答案与依据 */
export type PublicQuestion = Pick<DailyQuestion, "id" | "kind" | "text" | "options">;

export type PublicQuiz = {
  id: string;
  publish_date: string;
  title: string;
  content: string;
  questions: PublicQuestion[];
};

export type SubmitInput = {
  name: string;
  phone: string;
  durationSeconds: number;
  answers: Array<{ questionId: string; value: number | string }>;
};

export type SubmitResult = {
  score: number;
  total: number;
  passed: boolean;
  passCount: number;
};

function shanghaiToday(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

async function listJson(dir: string) {
  const supabase = createServiceClient();
  const { data, error } = await supabase.storage.from(BUCKET).list(dir, { limit: 500 });
  if (error) throw new Error(`读取存储失败：${error.message}`);
  return (data ?? []).map((file) => file.name).filter((name) => name.endsWith(".json"));
}

async function readQuiz(publishDate: string): Promise<DailyQuiz | null> {
  const supabase = createServiceClient();
  const names = await listJson(QUIZ_DIR);
  if (!names.includes(`${publishDate}.json`)) return null;
  const { data: blob, error } = await supabase.storage.from(BUCKET).download(`${QUIZ_DIR}/${publishDate}.json`);
  if (error) throw new Error(`读取题集失败：${error.message}`);
  const quiz = JSON.parse(await blob.text()) as DailyQuiz;
  return { ...quiz, publish_date: quiz.publish_date || publishDate };
}

/** 只读当天这份。昨天的题不再下发。 */
export async function getTodayQuizInternal(): Promise<DailyQuiz | null> {
  return readQuiz(shanghaiToday());
}

/** 下发给浏览器：剥离答案、依据 */
export function toPublicQuiz(quiz: DailyQuiz): PublicQuiz {
  return {
    id: quiz.id,
    publish_date: quiz.publish_date,
    title: quiz.title,
    content: quiz.content,
    questions: quiz.questions.map((question) => ({
      id: question.id,
      kind: question.kind,
      text: question.text,
      options: question.options,
    })),
  };
}

function normalize(value: string): string {
  return value.trim().replace(/\s+/g, "");
}

function matches(question: DailyQuestion, value: unknown): boolean {
  if (question.kind === "blank") {
    return typeof value === "string" && normalize(value) === normalize(question.answerText ?? "");
  }
  return typeof value === "number" && value === question.answer;
}

export function gradeQuiz(quiz: DailyQuiz, answers: SubmitInput["answers"]): SubmitResult {
  const given = new Map(answers.map((item) => [item.questionId, item.value]));
  const score = quiz.questions.reduce((sum, question) => sum + (matches(question, given.get(question.id)) ? 1 : 0), 0);
  const total = quiz.questions.length;
  const passCount = Number(quiz.pass_count || total);
  return { score, total, passed: score >= passCount, passCount };
}

/** 文件名里带手机号，列表就能判断重复，不必逐个下载 */
export async function hasSubmitted(date: string, phone: string, name: string): Promise<boolean> {
  const names = await listJson(`${SUBMISSION_DIR}/${date}`);
  const stamp = `${personStamp(name, phone)}_`;
  return names.some((fileName) => fileName.startsWith(stamp));
}

export async function hasExternalLock(requirementId: string, userId: string): Promise<boolean> {
  const supabase = createServiceClient();
  const { data, error } = await supabase.storage.from(BUCKET).download(`locks/${requirementId}/${userId}.json`);
  return !error && Boolean(data);
}

export async function readSubmission(date: string, phone: string, name: string) {
  const supabase = createServiceClient();
  const names = await listJson(`${SUBMISSION_DIR}/${date}`);
  const stamp = `${personStamp(name, phone)}_`;
  const fileName = names.find((item) => item.startsWith(stamp));
  if (!fileName) return null;
  const { data, error } = await supabase.storage.from(BUCKET).download(`${SUBMISSION_DIR}/${date}/${fileName}`);
  if (error) throw new Error(`读取作答失败：${error.message}`);
  return JSON.parse(await data.text()) as {
    score?: number;
    total?: number;
    durationSeconds?: number;
    answers?: Array<{ questionId: string; value: number | string }>;
  };
}

export async function saveSubmission(
  quiz: DailyQuiz,
  input: SubmitInput,
  result: SubmitResult,
): Promise<void> {
  const supabase = createServiceClient();
  const id = crypto.randomUUID();
  const path = `${SUBMISSION_DIR}/${quiz.publish_date}/${personStamp(input.name, input.phone)}_${id}.json`;
  const body = JSON.stringify(
    {
      id,
      quizId: quiz.id,
      publishDate: quiz.publish_date,
      name: input.name,
      phone: input.phone,
      score: result.score,
      total: result.total,
      wrongCount: result.total - result.score,
      durationSeconds: Math.min(Math.max(0, Math.round(input.durationSeconds)), 3 * 60 * 60),
      answers: input.answers,
      submittedAt: new Date().toISOString(),
      syncedAt: null,
      syncNote: null,
    },
    null,
    2,
  );
  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(path, new Blob([body], { type: "application/json" }), { contentType: "application/json", upsert: false });
  if (error) throw new Error(`保存作答失败：${error.message}`);
}
