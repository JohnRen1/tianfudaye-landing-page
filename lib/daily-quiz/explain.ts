import type { DailyQuestion, DailyQuiz } from "./types";

export type ReviewOption = {
  text: string;
  note: string;
  correct: boolean;
  chosen: boolean;
};

export type ReviewItem = {
  id: string;
  text: string;
  options: ReviewOption[];
  given: string;
  answerText: string;
  extra: string;
};

/** 依据写成「A：说明｜B：说明」时拆到每个选项；否则整句保留。 */
export function optionNotes(basis: string | undefined, count: number) {
  const notes = Array.from({ length: count }, () => "");
  const parts = (basis ?? "").split("｜").map((part) => part.trim()).filter(Boolean);
  let matched = 0;
  for (const part of parts) {
    const found = part.match(/^([A-F])：(.+)$/);
    if (!found) continue;
    const index = found[1].charCodeAt(0) - 65;
    if (index < 0 || index >= count) continue;
    notes[index] = found[2].trim();
    matched += 1;
  }
  return { notes, extra: matched ? "" : (basis ?? "").trim() };
}

function optionText(question: DailyQuestion, index: number) {
  const text = question.options?.[index] ?? "";
  if (question.kind === "choice") return `${String.fromCharCode(65 + index)} ${text}`;
  return text;
}

export function reviewQuiz(
  quiz: DailyQuiz,
  answers: Array<{ questionId: string; value: number | string }>,
): ReviewItem[] {
  const given = new Map(answers.map((item) => [item.questionId, item.value]));
  return quiz.questions.map((question) => {
    const value = given.get(question.id);
    const choices = question.options ?? [];
    const parsed = optionNotes(question.basis, choices.length);
    if (question.kind === "blank") {
      return {
        id: question.id,
        text: question.text,
        options: [],
        given: typeof value === "string" ? value : "",
        answerText: question.answerText ?? "",
        extra: parsed.extra,
      };
    }
    return {
      id: question.id,
      text: question.text,
      options: choices.map((_, index) => ({
        text: optionText(question, index),
        note: parsed.notes[index] ?? "",
        correct: question.answer === index,
        chosen: value === index,
      })),
      given: "",
      answerText: "",
      extra: parsed.extra,
    };
  });
}
