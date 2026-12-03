import { NextResponse } from "next/server";
import { reviewQuiz } from "@/lib/daily-quiz/explain";
import { authenticateAccount } from "@/lib/daily-quiz/password";
import { hasExternalLock, hasSubmitted, getTodayQuizInternal, readSubmission } from "@/lib/daily-quiz/store";

export const dynamic = "force-dynamic";

type Body = {
  username?: unknown;
  password?: unknown;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, message: "提交内容格式不正确" }, { status: 400 });
  }

  const username = typeof body.username === "string" ? body.username.trim().slice(0, 100) : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!username || password.length < 4 || password.length > 256) {
    return NextResponse.json({ ok: false, message: "账号或密码不正确" }, { status: 401 });
  }

  try {
    const quiz = await getTodayQuizInternal();
    if (!quiz) {
      return NextResponse.json({ ok: false, message: "今天没有需要完成的学习" }, { status: 404 });
    }
    const account = await authenticateAccount(quiz.assignees, username, password);
    if (!account) {
      return NextResponse.json({ ok: false, message: "账号或密码不正确" }, { status: 401 });
    }
    const requirementId = quiz.requirementId || quiz.requirement_id || "";
    if (requirementId && await hasExternalLock(requirementId, account.userId)) {
      const saved = await readSubmission(quiz.publish_date, account.phone, account.name);
      if (!saved) {
        return NextResponse.json({
          ok: true,
          already: true,
          closed: true,
          review: reviewQuiz(quiz, []),
        });
      }
    }
    if (await hasSubmitted(quiz.publish_date, account.phone, account.name)) {
      const saved = await readSubmission(quiz.publish_date, account.phone, account.name);
      const answers = saved?.answers ?? [];
      const score = saved?.score ?? 0;
      const total = saved?.total ?? quiz.questions.length;
      return NextResponse.json({
        ok: true,
        already: true,
        score,
        total,
        passed: score >= Number(quiz.pass_count || total),
        durationSeconds: saved?.durationSeconds ?? 0,
        review: reviewQuiz(quiz, answers),
      });
    }
    return NextResponse.json({ ok: true });
  } catch (cause) {
    console.error("[daily-quiz] 登录失败", cause);
    return NextResponse.json({ ok: false, message: "登录失败，请稍后再试" }, { status: 500 });
  }
}
