import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { authenticateAccount } from "@/lib/daily-quiz/password";
import type { DailyAssignee, DailyQuiz } from "@/lib/daily-quiz/types";
import { createServiceClient } from "@/lib/supabase";
import { PASS_SCORE, type Attempt, type Mode, type QuestionType, type TaxQuizUser } from "./types";

const DAILY_QUIZ_BUCKET = "daily-quiz";
const DAILY_QUIZ_DIR = "quizzes";
const ROSTER_CACHE_TTL_MS = 5 * 60 * 1000;

export const TAX_QUIZ_SESSION_COOKIE = "tax_quiz_session";
export const TAX_QUIZ_LEDGER_COOKIE = "tax_quiz_ledger_session";

const USER_SESSION_MAX_AGE = 7 * 24 * 60 * 60;
const LEDGER_SESSION_MAX_AGE = 12 * 60 * 60;

type RosterCache = {
  assignees: DailyAssignee[];
  sourceFile: string;
  expiresAt: number;
};

let rosterCache: RosterCache | null = null;

export function clearRosterCache(): void {
  rosterCache = null;
}

function getSigningSecret(): string {
  const secret =
    process.env.TAX_QUIZ_SESSION_SECRET?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!secret) {
    throw new Error("未配置 TAX_QUIZ_SESSION_SECRET 或 SUPABASE_SERVICE_ROLE_KEY");
  }
  return secret;
}

function signPayload(payload: Record<string, unknown>, maxAgeSeconds: number): string {
  const exp = Math.floor(Date.now() / 1000) + maxAgeSeconds;
  const body = Buffer.from(JSON.stringify({ ...payload, exp })).toString("base64url");
  const sig = createHmac("sha256", getSigningSecret()).update(body).digest("base64url");
  return `${body}.${sig}`;
}

function verifyPayload<T extends Record<string, unknown>>(token: string | undefined): (T & { exp: number }) | null {
  if (!token) return null;
  const dot = token.indexOf(".");
  if (dot <= 0 || dot === token.length - 1) return null;
  const body = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  try {
    const expected = createHmac("sha256", getSigningSecret()).update(body).digest("base64url");
    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expected);
    if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
      return null;
    }
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as T & { exp?: unknown };
    if (typeof parsed.exp !== "number" || parsed.exp <= Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed as T & { exp: number };
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | null): Map<string, string> {
  const map = new Map<string, string>();
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(";")) {
    const eq = part.indexOf("=");
    if (eq <= 0) continue;
    const key = part.slice(0, eq).trim();
    const val = part.slice(eq + 1).trim();
    if (key) map.set(key, decodeURIComponent(val));
  }
  return map;
}

export function setUserSessionCookie(response: NextResponse, user: TaxQuizUser): void {
  const token = signPayload(
    {
      kind: "user",
      userId: user.userId,
      username: user.username,
      name: user.name,
      phone: user.phone,
    },
    USER_SESSION_MAX_AGE,
  );
  response.cookies.set(TAX_QUIZ_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: USER_SESSION_MAX_AGE,
  });
}

export function clearUserSessionCookie(response: NextResponse): void {
  response.cookies.set(TAX_QUIZ_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export function readUserSession(request: Request): TaxQuizUser | null {
  const cookies = parseCookies(request.headers.get("cookie"));
  const payload = verifyPayload<{
    kind?: string;
    userId?: string;
    username?: string;
    name?: string;
    phone?: string;
  }>(cookies.get(TAX_QUIZ_SESSION_COOKIE));
  if (!payload || payload.kind !== "user" || !payload.username || !payload.name) {
    return null;
  }
  return {
    userId: payload.userId ?? "",
    username: payload.username,
    name: payload.name,
    phone: payload.phone ?? "",
  };
}

export function setLedgerSessionCookie(response: NextResponse): void {
  const token = signPayload({ kind: "ledger" }, LEDGER_SESSION_MAX_AGE);
  response.cookies.set(TAX_QUIZ_LEDGER_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: LEDGER_SESSION_MAX_AGE,
  });
}

export function clearLedgerSessionCookie(response: NextResponse): void {
  response.cookies.set(TAX_QUIZ_LEDGER_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
}

export function getLedgerPassword(): string {
  return (
    process.env.TAX_QUIZ_LEDGER_PASSWORD?.trim() ||
    process.env.TAX_QUIZ_ADMIN_PASSWORD?.trim() ||
    ""
  );
}

export function isAdminUsername(username: string): boolean {
  const raw = process.env.TAX_QUIZ_ADMIN_USERNAMES?.trim();
  if (!raw) return false;
  const allowSet = new Set(
    raw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  );
  return allowSet.has(username.trim());
}

export function verifyLedgerPassword(input: string): boolean {
  const expected = getLedgerPassword();
  if (!expected || !input) return false;
  const a = Buffer.from(input);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function hasLedgerAccess(request: Request): boolean {
  const cookies = parseCookies(request.headers.get("cookie"));
  const ledgerPayload = verifyPayload<{ kind?: string }>(cookies.get(TAX_QUIZ_LEDGER_COOKIE));
  if (ledgerPayload?.kind === "ledger") return true;
  const user = readUserSession(request);
  if (user && isAdminUsername(user.username)) return true;
  return false;
}

/**
 * 复用 daily-quiz 的内部名单：
 * 扫描 Supabase Storage `daily-quiz/quizzes/*.json`，按文件名倒序读取最新一份含 assignees 的文件。
 */
export async function loadSharedRoster(forceRefresh = false): Promise<{
  assignees: DailyAssignee[];
  sourceFile: string;
}> {
  if (!forceRefresh && rosterCache && rosterCache.expiresAt > Date.now()) {
    return { assignees: rosterCache.assignees, sourceFile: rosterCache.sourceFile };
  }

  const supabase = createServiceClient();
  const { data, error } = await supabase.storage.from(DAILY_QUIZ_BUCKET).list(DAILY_QUIZ_DIR, {
    limit: 500,
    sortBy: { column: "name", order: "desc" },
  });
  if (error) {
    throw new Error(`读取共享名单目录失败：${error.message}`);
  }

  const jsonNames = (data ?? [])
    .map((file) => file.name)
    .filter((name) => name.endsWith(".json"))
    .sort((a, b) => b.localeCompare(a));

  for (const name of jsonNames) {
    const { data: blob, error: downloadError } = await supabase.storage
      .from(DAILY_QUIZ_BUCKET)
      .download(`${DAILY_QUIZ_DIR}/${name}`);
    if (downloadError || !blob) continue;
    try {
      const parsed = JSON.parse(await blob.text()) as Partial<DailyQuiz>;
      if (Array.isArray(parsed.assignees) && parsed.assignees.length > 0) {
        rosterCache = {
          assignees: parsed.assignees,
          sourceFile: name,
          expiresAt: Date.now() + ROSTER_CACHE_TTL_MS,
        };
        return { assignees: parsed.assignees, sourceFile: name };
      }
    } catch {
      continue;
    }
  }

  return { assignees: [], sourceFile: "" };
}

export async function authenticateTaxQuizUser(
  username: string,
  password: string,
): Promise<TaxQuizUser | null> {
  const { assignees } = await loadSharedRoster();
  let matched = await authenticateAccount(assignees, username, password);
  if (!matched) {
    // 若缓存未命中（例如数据中台刚同步新名单/改密码），强制刷新一次再校验
    const refreshed = await loadSharedRoster(true);
    matched = await authenticateAccount(refreshed.assignees, username, password);
  }
  if (!matched) return null;
  return {
    userId: matched.userId,
    username: matched.username,
    name: matched.name,
    phone: matched.phone,
  };
}

export type InsertAttemptInput = {
  mode: Mode;
  bankScope: string;
  subject: string;
  scope: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  score: number;
  durationSeconds: number;
  byType: Array<{ type: QuestionType; total: number; correct: number }>;
};

type AttemptDbRow = {
  id: string;
  user_id: string;
  username: string;
  name: string;
  phone: string;
  mode: Mode;
  bank_scope: string;
  subject: string;
  scope: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  score: number;
  passed: boolean;
  duration_seconds: number;
  by_type: Array<{ type: QuestionType; total: number; correct: number }> | null;
  submitted_at: string;
};

function mapDbRowToAttempt(row: AttemptDbRow): Attempt {
  return {
    id: row.id,
    userId: row.user_id,
    username: row.username,
    name: row.name,
    phone: row.phone,
    mode: row.mode,
    bankScope: row.bank_scope,
    subject: row.subject,
    scope: row.scope,
    total: row.total,
    correct: row.correct,
    wrong: row.wrong,
    unanswered: row.unanswered,
    score: row.score,
    passed: row.passed,
    durationSeconds: row.duration_seconds,
    submittedAt: row.submitted_at,
    byType: Array.isArray(row.by_type) ? row.by_type : [],
  };
}

export async function insertTaxQuizAttempt(
  user: TaxQuizUser,
  input: InsertAttemptInput,
): Promise<Attempt> {
  const supabase = createServiceClient();
  const safeScore = Math.min(100, Math.max(0, Math.round(input.score)));
  const safeDuration = Math.min(Math.max(0, Math.round(input.durationSeconds)), 6 * 60 * 60);
  const rowPayload = {
    user_id: user.userId,
    username: user.username,
    name: user.name,
    phone: user.phone,
    mode: input.mode,
    bank_scope: input.bankScope,
    subject: input.subject,
    scope: input.scope,
    total: input.total,
    correct: input.correct,
    wrong: input.wrong,
    unanswered: input.unanswered,
    score: safeScore,
    passed: safeScore >= PASS_SCORE,
    duration_seconds: safeDuration,
    by_type: input.byType,
    submitted_at: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from("tax_quiz_attempts")
    .insert(rowPayload)
    .select("*")
    .single();

  if (error) {
    throw new Error(`写入答题记录失败：${error.message}`);
  }
  return mapDbRowToAttempt(data as AttemptDbRow);
}

export async function listTaxQuizAttempts(limit = 500): Promise<Attempt[]> {
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("tax_quiz_attempts")
    .select("*")
    .order("submitted_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`查询答题台账失败：${error.message}`);
  }
  return ((data ?? []) as AttemptDbRow[]).map(mapDbRowToAttempt);
}
