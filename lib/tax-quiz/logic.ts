import type { Answers, Attempt, Bank, Grade, Mode, Question, QuestionType } from "./types";

/** 答案字母规范化：去重 + 升序，用于多选集合比对 */
export function normalizeLetters(letters: string[]): string {
  return [...new Set(letters)].sort().join("");
}

export function isMulti(question: Question): boolean {
  return question.type === "多选" || question.answer.length > 1;
}

export function isCorrect(question: Question, chosen: string[] | undefined): boolean {
  if (!chosen || chosen.length === 0) return false;
  return normalizeLetters(chosen) === normalizeLetters(question.answer);
}

export function answerLabel(question: Question): string {
  return question.answer.join("");
}

export function optionLetter(index: number): string {
  return String.fromCharCode(65 + index);
}

export function grade(questions: Question[], answers: Answers, durationSeconds: number): Grade {
  const byType = new Map<QuestionType, { total: number; correct: number }>();
  const wrongIds: string[] = [];
  let correct = 0;
  let unanswered = 0;

  for (const question of questions) {
    const bucket = byType.get(question.type) ?? { total: 0, correct: 0 };
    bucket.total += 1;
    const chosen = answers[question.id];
    if (!chosen || chosen.length === 0) {
      unanswered += 1;
      wrongIds.push(question.id);
    } else if (isCorrect(question, chosen)) {
      correct += 1;
      bucket.correct += 1;
    } else {
      wrongIds.push(question.id);
    }
    byType.set(question.type, bucket);
  }

  const total = questions.length;
  return {
    total,
    correct,
    wrong: total - correct - unanswered,
    unanswered,
    score: total === 0 ? 0 : Math.round((correct / total) * 100),
    byType: [...byType.entries()]
      .sort((a, b) => a[0].localeCompare(b[0], "zh-Hans-CN"))
      .map(([type, stat]) => ({ type, ...stat })),
    wrongIds,
  };
}

export function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    return `${hours}:${String(minutes % 60).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }
  return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
}

export function formatMinutes(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  if (minutes === 0) return `${rest} 秒`;
  if (rest === 0) return `${minutes} 分钟`;
  return `${minutes} 分 ${rest} 秒`;
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

export function percent(part: number, total: number): number {
  return total === 0 ? 0 : Math.round((part / total) * 100);
}

export function maskPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11) {
    return digits.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");
  }
  return phone;
}

export function shanghaiDateKey(input: string | Date = new Date()): string {
  const date = typeof input === "string" ? new Date(input) : input;
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/* ---------------- 组卷 ---------------- */

export type PracticeConfig = {
  banks: string[];
  subject: string | "all";
  chapterNos: number[];
  types: QuestionType[];
  size: number | "all";
  shuffle: boolean;
};

export type MockConfig = {
  banks: string[];
  subjects: string[];
  size: number;
};

const MOCK_RATIO: Array<{ types: QuestionType[]; weight: number }> = [
  { types: ["单选"], weight: 0.5 },
  { types: ["多选"], weight: 0.35 },
  { types: ["计算", "综合"], weight: 0.15 },
];

export function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function numKey(question: Question): [number, number, number, number] {
  const [major, minor] = question.num.split(".");
  return [question.chapterNo, Number(major) || 0, Number(minor) || 0, question.sub];
}

export function sortByBook(questions: Question[]): Question[] {
  return [...questions].sort((a, b) => {
    const ka = numKey(a);
    const kb = numKey(b);
    return ka[0] - kb[0] || ka[1] - kb[1] || ka[2] - kb[2] || ka[3] - kb[3];
  });
}

export function filterPool(bank: Bank, config: PracticeConfig): Question[] {
  const typeSet = new Set(config.types);
  const bankSet = new Set(config.banks);
  return bank.questions.filter((question) => {
    if (!bankSet.has(question.bank)) return false;
    if (config.subject !== "all" && question.subject !== config.subject) return false;
    if (config.chapterNos.length > 0 && !config.chapterNos.includes(question.chapterNo)) return false;
    return typeSet.has(question.type);
  });
}

export function buildPractice(bank: Bank, config: PracticeConfig): Question[] {
  const pool = filterPool(bank, config);
  const ordered = config.shuffle ? shuffle(pool) : sortByBook(pool);
  if (config.size === "all") return ordered;
  return ordered.slice(0, Math.min(config.size, ordered.length));
}

function allocate(size: number, lengths: number[], weights: number[]): number[] {
  const quota = lengths.map((length, index) => Math.min(length, Math.floor(size * weights[index])));
  let assigned = quota.reduce((sum, value) => sum + value, 0);
  let guard = 0;
  while (assigned < size && guard < 1000) {
    guard += 1;
    let best = -1;
    let bestGap = -Infinity;
    for (let index = 0; index < quota.length; index += 1) {
      if (quota[index] >= lengths[index]) continue;
      const gap = size * weights[index] - quota[index];
      if (gap > bestGap) {
        bestGap = gap;
        best = index;
      }
    }
    if (best < 0) break;
    quota[best] += 1;
    assigned += 1;
  }
  return quota;
}

function scopedQuestions(bank: Bank, config: MockConfig): Question[] {
  const subjects = new Set(config.subjects);
  const banks = new Set(config.banks);
  return bank.questions.filter(
    (question) => subjects.has(question.subject) && banks.has(question.bank),
  );
}

export function mockPlanCounts(
  bank: Bank,
  config: MockConfig,
): Array<{ types: QuestionType[]; count: number }> {
  const scoped = scopedQuestions(bank, config);
  const size = Math.min(config.size, scoped.length);
  const quota = allocate(
    size,
    MOCK_RATIO.map((group) => scoped.filter((q) => group.types.includes(q.type)).length),
    MOCK_RATIO.map((group) => group.weight),
  );
  return MOCK_RATIO.map((group, index) => ({ types: group.types, count: quota[index] }));
}

export function buildMock(bank: Bank, config: MockConfig): Question[] {
  const scoped = scopedQuestions(bank, config);
  const size = Math.min(config.size, scoped.length);
  const groups = MOCK_RATIO.map((group) => ({
    types: group.types,
    pool: shuffle(scoped.filter((question) => group.types.includes(question.type))),
  }));
  const quota = allocate(
    size,
    groups.map((group) => group.pool.length),
    MOCK_RATIO.map((group) => group.weight),
  );
  const chosen = groups.flatMap((group, index) => group.pool.slice(0, quota[index]));
  const order: QuestionType[] = ["单选", "多选", "计算", "综合"];
  return chosen.sort(
    (a, b) => order.indexOf(a.type) - order.indexOf(b.type) || a.id.localeCompare(b.id),
  );
}

/* ---------------- 本地存储 ---------------- */

const STORAGE_KEY = "taxquiz.v1";
const MAX_ATTEMPTS = 80;

export type WrongEntry = { qid: string; subject: string; count: number; updatedAt: string };

export type ActiveSession = {
  mode: Mode;
  questionIds: string[];
  answers: Answers;
  index: number;
  startedAt: number;
  scope: string;
  subject: string;
  limitSeconds: number | null;
};

export type LocalData = {
  prefs: { name: string; username: string };
  seen: string[];
  wrong: WrongEntry[];
  attempts: Attempt[];
  active: ActiveSession | null;
};

const EMPTY: LocalData = {
  prefs: { name: "", username: "" },
  seen: [],
  wrong: [],
  attempts: [],
  active: null,
};

export function readLocal(): LocalData {
  if (typeof window === "undefined") return { ...EMPTY };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY };
    const parsed = JSON.parse(raw) as Partial<LocalData> | null;
    if (!parsed || typeof parsed !== "object") return { ...EMPTY };
    return {
      prefs: {
        name: typeof parsed.prefs?.name === "string" ? parsed.prefs.name : "",
        username: typeof parsed.prefs?.username === "string" ? parsed.prefs.username : "",
      },
      seen: Array.isArray(parsed.seen) ? parsed.seen.filter((id) => typeof id === "string") : [],
      wrong: Array.isArray(parsed.wrong)
        ? parsed.wrong.filter((entry) => entry && typeof entry.qid === "string")
        : [],
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      active: parsed.active && Array.isArray(parsed.active.questionIds) ? parsed.active : null,
    };
  } catch {
    return { ...EMPTY };
  }
}

export function writeLocal(data: LocalData): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // 隐私模式或配额满：降级为本次会话有效，不打断答题
  }
}

export function updateLocal(mutate: (data: LocalData) => void): LocalData {
  const data = readLocal();
  mutate(data);
  writeLocal(data);
  return data;
}

export function saveAttempt(attempt: Attempt): void {
  updateLocal((data) => {
    data.attempts = [attempt, ...data.attempts].slice(0, MAX_ATTEMPTS);
  });
}

export function markSeen(ids: string[]): void {
  updateLocal((data) => {
    data.seen = [...new Set([...data.seen, ...ids])];
  });
}

export function addWrong(qids: string[], subjectOf: (qid: string) => string): void {
  updateLocal((data) => {
    const map = new Map(data.wrong.map((entry) => [entry.qid, entry]));
    const now = new Date().toISOString();
    for (const qid of qids) {
      const existing = map.get(qid);
      map.set(qid, {
        qid,
        subject: existing?.subject ?? subjectOf(qid),
        count: (existing?.count ?? 0) + 1,
        updatedAt: now,
      });
    }
    data.wrong = [...map.values()];
  });
}

export function removeWrong(qid: string): void {
  updateLocal((data) => {
    data.wrong = data.wrong.filter((entry) => entry.qid !== qid);
  });
}

export function clearWrong(): void {
  updateLocal((data) => {
    data.wrong = [];
  });
}

export function saveActive(session: ActiveSession | null): void {
  updateLocal((data) => {
    data.active = session;
  });
}
