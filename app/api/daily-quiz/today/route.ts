import { NextResponse } from "next/server";
import { getLatestQuizInternal, toPublicQuiz } from "@/lib/daily-quiz/store";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const quiz = await getLatestQuizInternal();
    if (!quiz) {
      return NextResponse.json({ ok: true, quiz: null });
    }
    return NextResponse.json({ ok: true, quiz: toPublicQuiz(quiz) });
  } catch (cause) {
    console.error("[daily-quiz] 读取题集失败", cause);
    return NextResponse.json({ ok: false, message: "题目读取失败，请稍后再试" }, { status: 500 });
  }
}
