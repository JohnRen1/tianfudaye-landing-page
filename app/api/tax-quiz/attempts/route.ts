import { NextResponse } from "next/server";
import { insertTaxQuizAttempt, readUserSession } from "@/lib/tax-quiz/server";
import { QUESTION_TYPES, type Mode, type QuestionType } from "@/lib/tax-quiz/types";

export const dynamic = "force-dynamic";

type Body = {
  mode?: unknown;
  bankScope?: unknown;
  subject?: unknown;
  scope?: unknown;
  total?: unknown;
  correct?: unknown;
  wrong?: unknown;
  unanswered?: unknown;
  score?: unknown;
  durationSeconds?: unknown;
  byType?: unknown;
};

const VALID_TYPES = new Set<string>(QUESTION_TYPES);

function toNonNegativeInt(value: unknown): number | null {
  if (typeof value !== "number" || !Number.isFinite(value)) return null;
  const rounded = Math.round(value);
  return rounded >= 0 ? rounded : null;
}

export async function POST(request: Request) {
  const user = readUserSession(request);
  if (!user) {
    return NextResponse.json({ ok: false, message: "登录状态已失效，请重新登录" }, { status: 401 });
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, message: "提交内容格式不正确" }, { status: 400 });
  }

  const mode: Mode | null = body.mode === "practice" || body.mode === "mock" ? body.mode : null;
  const bankScope = typeof body.bankScope === "string" ? body.bankScope.trim().slice(0, 80) : "all";
  const subject = typeof body.subject === "string" ? body.subject.trim().slice(0, 80) : "";
  const scope = typeof body.scope === "string" ? body.scope.trim().slice(0, 120) : "";
  const total = toNonNegativeInt(body.total);
  const correct = toNonNegativeInt(body.correct);
  const wrong = toNonNegativeInt(body.wrong);
  const unanswered = toNonNegativeInt(body.unanswered);
  const durationSeconds = toNonNegativeInt(body.durationSeconds);

  if (
    !mode ||
    !subject ||
    !scope ||
    total === null ||
    total <= 0 ||
    correct === null ||
    wrong === null ||
    unanswered === null ||
    durationSeconds === null ||
    correct + wrong + unanswered !== total
  ) {
    return NextResponse.json({ ok: false, message: "作答数据校验不通过" }, { status: 422 });
  }

  // 服务端按 100 分制重新核算得分，防止客户端篡改
  const score = Math.round((correct / total) * 100);

  const byType: Array<{ type: QuestionType; total: number; correct: number }> = Array.isArray(body.byType)
    ? body.byType
        .filter((item): item is { type: QuestionType; total: number; correct: number } => {
          if (!item || typeof item !== "object") return false;
          const record = item as Record<string, unknown>;
          return (
            typeof record.type === "string" &&
            VALID_TYPES.has(record.type) &&
            typeof record.total === "number" &&
            typeof record.correct === "number" &&
            record.total >= 0 &&
            record.correct >= 0 &&
            record.correct <= record.total
          );
        })
        .map((item) => ({
          type: item.type,
          total: Math.round(item.total),
          correct: Math.round(item.correct),
        }))
    : [];

  try {
    const attempt = await insertTaxQuizAttempt(user, {
      mode,
      bankScope: bankScope || "all",
      subject,
      scope,
      total,
      correct,
      wrong,
      unanswered,
      score,
      durationSeconds,
      byType,
    });
    return NextResponse.json({ ok: true, attempt });
  } catch (cause) {
    console.error("[tax-quiz] 保存答题记录失败", cause);
    return NextResponse.json({ ok: false, message: "成绩保存失败，请稍后重试" }, { status: 500 });
  }
}
