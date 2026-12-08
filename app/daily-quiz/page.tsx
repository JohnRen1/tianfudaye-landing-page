import type { Metadata } from "next";
import { DailyQuizApp } from "@/components/daily-quiz/daily-quiz-app";
import { getTodayQuizInternal, toPublicQuiz, type PublicQuiz } from "@/lib/daily-quiz/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "每日一练",
  description: "每天更新的内部学习答题",
};

export default async function DailyQuizPage() {
  let quiz: PublicQuiz | null = null;
  let message = "";
  try {
    const internal = await getTodayQuizInternal();
    quiz = internal ? toPublicQuiz(internal) : null;
  } catch (cause) {
    console.error("[daily-quiz] 页面读取题集失败", cause);
    message = "题目读取失败，请稍后再试";
  }
  return <DailyQuizApp initialQuiz={quiz} initialMessage={message} />;
}
