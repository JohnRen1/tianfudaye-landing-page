import { afterEach, describe, expect, it } from "vitest";
import { NextResponse } from "next/server";
import { buildMock, grade, isMulti, maskPhone, shanghaiDateKey } from "@/lib/tax-quiz/logic";
import {
  clearLedgerSessionCookie,
  clearUserSessionCookie,
  hasLedgerAccess,
  readUserSession,
  setLedgerSessionCookie,
  setUserSessionCookie,
  verifyLedgerPassword,
} from "@/lib/tax-quiz/server";
import { PASS_SCORE, type Bank, type Question } from "@/lib/tax-quiz/types";

function makeQuestion(overrides: Partial<Question> & { id: string }): Question {
  return {
    bank: "只做好题",
    subject: "税法（Ⅱ）",
    chapterNo: 1,
    chapter: "第一章 企业所得税",
    type: "单选",
    tag: "",
    num: "1.1",
    sub: 0,
    material: "",
    stem: "测试题干",
    options: ["选项A", "选项B", "选项C", "选项D"],
    answer: ["A"],
    explanation: "解析",
    page: 1,
    source: "测试来源",
    ...overrides,
  };
}

function cookieHeaderFrom(response: NextResponse): string {
  return response.cookies
    .getAll()
    .map((c) => `${c.name}=${encodeURIComponent(c.value)}`)
    .join("; ");
}

describe("tax-quiz 核心逻辑", () => {
  it("合格线统一为 100 分制 60 分", () => {
    expect(PASS_SCORE).toBe(60);
    const questions = Array.from({ length: 10 }, (_, idx) => makeQuestion({ id: `q-${idx}` }));
    const answers = Object.fromEntries(questions.slice(0, 6).map((q) => [q.id, ["A"]]));
    const result = grade(questions, answers, 120);
    expect(result.score).toBe(60);
    expect(result.score >= PASS_SCORE).toBe(true);
  });

  it("isMulti 正确识别多选题与不定项多答案题", () => {
    expect(isMulti(makeQuestion({ id: "s1", type: "单选", answer: ["A"] }))).toBe(false);
    expect(isMulti(makeQuestion({ id: "m1", type: "多选", answer: ["A"] }))).toBe(true);
    expect(isMulti(makeQuestion({ id: "m2", type: "多选", answer: ["A", "B"] }))).toBe(true);
    expect(isMulti(makeQuestion({ id: "c1", type: "计算", answer: ["A", "C"] }))).toBe(true);
  });

  it("buildMock 按题型权重分配题量", () => {
    const questions: Question[] = [
      ...Array.from({ length: 30 }, (_, i) => makeQuestion({ id: `s-${i}`, type: "单选" })),
      ...Array.from({ length: 25 }, (_, i) => makeQuestion({ id: `m-${i}`, type: "多选", answer: ["A", "B"] })),
      ...Array.from({ length: 15 }, (_, i) => makeQuestion({ id: `c-${i}`, type: "计算" })),
    ];
    const bank: Bank = {
      version: "2026.3",
      sources: ["只做好题"],
      total: questions.length,
      banks: [{ name: "只做好题", count: questions.length, subjects: [{ name: "税法（Ⅱ）", count: questions.length, chapters: [] }] }],
      questions,
    };
    const picked = buildMock(bank, { banks: ["只做好题"], subjects: ["税法（Ⅱ）"], size: 50 });
    expect(picked).toHaveLength(50);
    expect(picked.filter((q) => q.type === "单选")).toHaveLength(25);
    expect(picked.filter((q) => q.type === "多选")).toHaveLength(18);
    expect(picked.filter((q) => q.type === "计算")).toHaveLength(7);
  });

  it("maskPhone 与 shanghaiDateKey 正常格式化", () => {
    expect(maskPhone("13812345678")).toBe("138****5678");
    expect(shanghaiDateKey("2026-12-05T16:30:00.000Z")).toBe("2026-12-06");
  });
});

describe("tax-quiz 服务端会话与台账鉴权", () => {
  const originalSecret = process.env.TAX_QUIZ_SESSION_SECRET;
  const originalLedgerPwd = process.env.TAX_QUIZ_LEDGER_PASSWORD;
  const originalAdmins = process.env.TAX_QUIZ_ADMIN_USERNAMES;

  afterEach(() => {
    process.env.TAX_QUIZ_SESSION_SECRET = originalSecret;
    process.env.TAX_QUIZ_LEDGER_PASSWORD = originalLedgerPwd;
    process.env.TAX_QUIZ_ADMIN_USERNAMES = originalAdmins;
  });

  it("签发、读取与清除学员会话 Cookie", () => {
    process.env.TAX_QUIZ_SESSION_SECRET = "unit-test-secret-key";
    const res = NextResponse.json({ ok: true });
    setUserSessionCookie(res, {
      userId: "u-1",
      username: "zhangsan",
      name: "张三",
      phone: "13800138000",
    });

    const req = new Request("http://localhost/api/tax-quiz/session", {
      headers: { cookie: cookieHeaderFrom(res) },
    });
    expect(readUserSession(req)).toEqual({
      userId: "u-1",
      username: "zhangsan",
      name: "张三",
      phone: "13800138000",
    });

    const cleared = NextResponse.json({ ok: true });
    clearUserSessionCookie(cleared);
    const req2 = new Request("http://localhost/api/tax-quiz/session", {
      headers: { cookie: cookieHeaderFrom(cleared) },
    });
    expect(readUserSession(req2)).toBeNull();
  });

  it("台账口令校验与管理员白名单鉴权生效", () => {
    process.env.TAX_QUIZ_SESSION_SECRET = "unit-test-secret-key";
    process.env.TAX_QUIZ_LEDGER_PASSWORD = "super-secret-password";
    process.env.TAX_QUIZ_ADMIN_USERNAMES = "admin01,boss";

    expect(verifyLedgerPassword("super-secret-password")).toBe(true);
    expect(verifyLedgerPassword("wrong")).toBe(false);

    const ledgerRes = NextResponse.json({ ok: true });
    setLedgerSessionCookie(ledgerRes);
    expect(
      hasLedgerAccess(
        new Request("http://localhost/api/tax-quiz/ledger", {
          headers: { cookie: cookieHeaderFrom(ledgerRes) },
        }),
      ),
    ).toBe(true);

    const clearedLedger = NextResponse.json({ ok: true });
    clearLedgerSessionCookie(clearedLedger);
    expect(
      hasLedgerAccess(
        new Request("http://localhost/api/tax-quiz/ledger", {
          headers: { cookie: cookieHeaderFrom(clearedLedger) },
        }),
      ),
    ).toBe(false);

    // 白名单管理员账号已登录时可直接进入台账
    const adminRes = NextResponse.json({ ok: true });
    setUserSessionCookie(adminRes, {
      userId: "u-admin",
      username: "admin01",
      name: "管理员",
      phone: "13900139000",
    });
    expect(
      hasLedgerAccess(
        new Request("http://localhost/api/tax-quiz/ledger", {
          headers: { cookie: cookieHeaderFrom(adminRes) },
        }),
      ),
    ).toBe(true);
  });
});
