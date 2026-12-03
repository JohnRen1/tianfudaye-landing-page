import { describe, expect, it } from "vitest";
import { optionNotes, reviewQuiz } from "@/lib/daily-quiz/explain";
import type { DailyQuiz } from "@/lib/daily-quiz/types";

const quiz: DailyQuiz = {
  id: "q",
  requirement_id: "r",
  publish_date: "2026-12-03",
  title: "第 2 天",
  content: "",
  pass_count: 1,
  due_date: "2026-12-03",
  questions: [
    {
      id: "q1",
      kind: "choice",
      text: "哪一句是文化定位",
      options: ["文化定位", "使命", "愿景", "传播用语"],
      answer: 0,
      basis: "A：文化定位｜B：使命｜C：愿景｜D：传播用语",
    },
  ],
};

describe("daily quiz explanations", () => {
  it("splits a per-option basis onto each choice", () => {
    expect(optionNotes("A：文化定位｜B：使命", 2)).toEqual({
      notes: ["文化定位", "使命"],
      extra: "",
    });
  });

  it("keeps an unstructured basis as one line", () => {
    expect(optionNotes("先核对客户名称", 2).extra).toBe("先核对客户名称");
  });

  it("marks the correct option and the option the person chose", () => {
    const [item] = reviewQuiz(quiz, [{ questionId: "q1", value: 1 }]);
    expect(item.options[0]).toMatchObject({ text: "A 文化定位", note: "文化定位", correct: true, chosen: false });
    expect(item.options[1]).toMatchObject({ text: "B 使命", note: "使命", correct: false, chosen: true });
  });
});