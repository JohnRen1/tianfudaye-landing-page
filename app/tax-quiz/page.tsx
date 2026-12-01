import type { Metadata } from "next";
import { TaxQuizApp } from "@/components/tax-quiz/tax-quiz-app";

export const metadata: Metadata = {
  title: "税务师刷题台",
  description: "税务师《税法（Ⅱ）》《涉税服务实务》客观题练习与模拟考",
};

export default function TaxQuizPage() {
  return <TaxQuizApp />;
}
