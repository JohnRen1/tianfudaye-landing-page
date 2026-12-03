import { NextResponse } from "next/server";
import { reviewQuiz } from "@/lib/daily-quiz/explain";
import { authenticateAccount } from "@/lib/daily-quiz/password";
import {
  gradeQuiz,
  hasExternalLock,
  hasSubmitted,
  readSubmission,
  saveSubmission,
  getTodayQuizInternal,
} from "@/lib/daily-quiz/store";

export const dynamic = "force-dynamic";

type Body = {
  username?: unknown;
  password?: unknown;
  durationSeconds?: unknown;
  answers?: unknown;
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
  const durationSeconds = typeof body.durationSeconds === "number" ? body.durationSeconds : 0;
  const answers = Array.isArray(body.answers) ? body.answers : [];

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
    const name = account.name;
    const phone = account.phone;

    const normalized = answers
      .filter((item): item is { questionId: string; value: number | string } =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as { questionId?: unknown }).questionId === "string" &&
        (typeof (item as { value?: unknown }).value === "number" ||
          typeof (item as { value?: unknown }).value === "string"),
      )
      .map((item) => ({ questionId: item.questionId, value: item.value }));

    const answered = new Set(normalized.map((item) => item.questionId));
    if (!quiz.questions.every((question) => answered.has(question.id))) {
      return NextResponse.json({ ok: false, message: "请把题目全部答完再交卷" }, { status: 422 });
    }

    // 判分只在服务端做，浏览器拿不到答案
    const requirementId = quiz.requirementId || quiz.requirement_id || "";
    if (requirementId && await hasExternalLock(requirementId, account.userId)) {
      return NextResponse.json({
        ok: false,
        already: true,
        closed: true,
        message: "已经交卷，不能再答",
        review: reviewQuiz(quiz, []),
      }, { status: 409 });
    }

    const result = gradeQuiz(quiz, normalized);

    if (await hasSubmitted(quiz.publish_date, phone, name)) {
      const saved = await readSubmission(quiz.publish_date, phone, name);
      const score = saved?.score ?? result.score;
      const total = saved?.total ?? result.total;
      return NextResponse.json({
        ok: false,
        already: true,
        message: "已经交卷，不能再答",
        score,
        total,
        passed: score >= Number(quiz.pass_count || total),
        durationSeconds: saved?.durationSeconds ?? 0,
        review: reviewQuiz(quiz, saved?.answers ?? []),
      }, { status: 409 });
    }

    await saveSubmission(quiz, { name, phone, durationSeconds, answers: normalized }, result);
    return NextResponse.json({ ok: true, ...result, review: reviewQuiz(quiz, normalized) });
  } catch (cause) {
    console.error("[daily-quiz] 交卷失败", cause);
    return NextResponse.json({ ok: false, message: "交卷失败，请稍后再试" }, { status: 500 });
  }
}
