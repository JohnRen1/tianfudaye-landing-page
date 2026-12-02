import { NextResponse } from "next/server";
import {
  gradeQuiz,
  hasSubmitted,
  saveSubmission,
  getLatestQuizInternal,
} from "@/lib/daily-quiz/store";

export const dynamic = "force-dynamic";

type Body = {
  name?: unknown;
  phone?: unknown;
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

  const name = typeof body.name === "string" ? body.name.trim().slice(0, 20) : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const durationSeconds = typeof body.durationSeconds === "number" ? body.durationSeconds : 0;
  const answers = Array.isArray(body.answers) ? body.answers : [];

  if (!name) {
    return NextResponse.json({ ok: false, message: "请填写姓名" }, { status: 422 });
  }
  if (!/^1[3-9]\d{9}$/.test(phone)) {
    return NextResponse.json({ ok: false, message: "请填写有效的手机号" }, { status: 422 });
  }

  try {
    const quiz = await getLatestQuizInternal();
    if (!quiz) {
      return NextResponse.json({ ok: false, message: "今天没有发布题目" }, { status: 404 });
    }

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
    const result = gradeQuiz(quiz, normalized);

    if (await hasSubmitted(quiz.publish_date, phone)) {
      return NextResponse.json({ ok: false, message: "这个手机号今天已经交过卷了" }, { status: 409 });
    }

    await saveSubmission(quiz, { name, phone, durationSeconds, answers: normalized }, result);
    return NextResponse.json({ ok: true, ...result });
  } catch (cause) {
    console.error("[daily-quiz] 交卷失败", cause);
    return NextResponse.json({ ok: false, message: "交卷失败，请稍后再试" }, { status: 500 });
  }
}
