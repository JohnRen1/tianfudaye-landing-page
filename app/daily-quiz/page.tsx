import type { Metadata } from "next";
import { DailyQuizApp } from "@/components/daily-quiz/daily-quiz-app";

export const metadata: Metadata = {
  title: "每日一练",
  description: "每天更新的内部学习答题",
};

export default function DailyQuizPage() {
  return <DailyQuizApp />;
}
