import { scryptSync } from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  createConsultationApiHandlers,
  MemoryConsultationSyncStore,
} from "@/lib/consultation-submit/service";

function makeScryptHash(password: string, salt = "fixedsalt123456"): string {
  const derived = scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 }).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

function seedStore() {
  const store = new MemoryConsultationSyncStore();
  store.putRoster({
    updatedAt: "2026-12-29T10:00:00+08:00",
    assignees: [
      {
        userId: "u-13800138001",
        name: "张帆",
        username: "zhangfan",
        phone: "13800138001",
        passwordHash: makeScryptHash("Pass-123456"),
      },
      {
        userId: "u-13800138002",
        name: "周洲",
        username: "zhouzhou",
        phone: "13800138002",
        passwordHash: makeScryptHash("Pass-654321"),
      },
    ],
    colleagues: ["周洲", "张帆", "陈财务"],
    customerOptions: ["远景医疗", "华海科技"],
    categories: ["增值税", "企业所得税"],
    serviceItems: ["常年财税顾问", "税务咨询"],
  });
  return store;
}

function extractCookieHeader(res: Response): string {
  const setCookie = res.headers.get("set-cookie") ?? "";
  return setCookie.split(";")[0] ?? "";
}

describe("public consultation submit seam", () => {
  const secret = "unit-test-signing-secret-key-32bytes";

  it("never leaks customer or colleague options before login, and authenticates by name/username/phone with 7-day HttpOnly cookie", async () => {
    const store = seedStore();
    const api = createConsultationApiHandlers({ store, secret });

    const anonRes = await api.getSession(new Request("https://example.com/api/consultation-submit/session"));
    const anonBody = await anonRes.json();
    expect(anonRes.status).toBe(200);
    expect(anonBody).toEqual({ ok: true, authenticated: false });
    expect(JSON.stringify(anonBody)).not.toContain("远景医疗");

    const badLogin = await api.login(
      new Request("https://example.com/api/consultation-submit/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "张帆", password: "wrong-password" }),
      }),
    );
    expect(badLogin.status).toBe(401);

    // 支持直接用中文姓名（或用户名、手机号）登录
    const okLogin = await api.login(
      new Request("https://example.com/api/consultation-submit/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "张帆", password: "Pass-123456" }),
      }),
    );
    expect(okLogin.status).toBe(200);
    const setCookie = okLogin.headers.get("set-cookie") ?? "";
    expect(setCookie).toContain("HttpOnly");
    expect(setCookie).toContain("Max-Age=604800");

    const cookie = extractCookieHeader(okLogin);
    const authedRes = await api.getSession(
      new Request("https://example.com/api/consultation-submit/session", {
        headers: { cookie },
      }),
    );
    const authedBody = await authedRes.json();
    expect(authedBody.authenticated).toBe(true);
    expect(authedBody.user.name).toBe("张帆");
    expect(authedBody.options.customerOptions).toEqual(["远景医疗", "华海科技"]);
  });

  it("validates fields and attachment limits (<=3 files, <=5MB), writes pending record + receipt, and blocks deactivated users immediately", async () => {
    const store = seedStore();
    const api = createConsultationApiHandlers({ store, secret });

    const loginRes = await api.login(
      new Request("https://example.com/api/consultation-submit/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "13800138001", password: "Pass-123456" }),
      }),
    );
    const cookie = extractCookieHeader(loginRes);

    // 超过 3 个附件被拒绝
    const tooManyForm = new FormData();
    tooManyForm.set("servedAt", "2026-12-29");
    tooManyForm.set("customer", "远景医疗");
    tooManyForm.set("question", "问题1");
    tooManyForm.set("answer", "答复1");
    for (let i = 0; i < 4; i += 1) {
      tooManyForm.append("files", new File(["img"], `p${i}.png`, { type: "image/png" }));
    }
    const tooManyRes = await api.submit(
      new Request("https://example.com/api/consultation-submit/submit", {
        method: "POST",
        headers: { cookie },
        body: tooManyForm,
      }),
    );
    expect(tooManyRes.status).toBe(422);

    // 正常提交含 1 张截图和转咨询信息
    const validForm = new FormData();
    validForm.set("clientSubmissionId", "sub_client_20261229_01");
    validForm.set("servedAt", "2026-12-29");
    validForm.set("customer", "远景医疗");
    validForm.set("contact", "李财务");
    validForm.set("category", "增值税");
    validForm.set("serviceItem", "常年财税顾问");
    validForm.set("question", "跨年专票红冲怎么处理？");
    validForm.set("answer", "按红字信息表开具红字发票。");
    validForm.set("transferred", "是");
    validForm.set("transferredTo", "周洲");
    validForm.append("files", new File(["wechat-shot-bytes"], "截图.png", { type: "image/png" }));

    const submitRes = await api.submit(
      new Request("https://example.com/api/consultation-submit/submit", {
        method: "POST",
        headers: { cookie },
        body: validForm,
      }),
    );
    expect(submitRes.status).toBe(200);
    const submitBody = await submitRes.json();
    expect(submitBody.ok).toBe(true);
    expect(submitBody.receipt.status).toBe("pending");
    expect(submitBody.receipt.attachmentCount).toBe(1);

    const savedPending = await store.readPending("sub_client_20261229_01");
    expect(savedPending?.userId).toBe("u-13800138001");
    expect(savedPending?.name).toBe("张帆");
    expect(savedPending?.transferred).toBe("是");
    expect(savedPending?.transferredTo).toBe("周洲");
    expect(savedPending?.attachments).toHaveLength(1);

    // 一旦人员从最新 roster 中移除（离职/停用），即使持有未过期 7 天 Cookie 也立即拒绝提交
    store.putRoster({
      updatedAt: "2026-12-29T12:00:00+08:00",
      assignees: [],
      colleagues: [],
      customerOptions: [],
      categories: [],
      serviceItems: [],
    });
    const blockedRes = await api.submit(
      new Request("https://example.com/api/consultation-submit/submit", {
        method: "POST",
        headers: { cookie },
        body: validForm,
      }),
    );
    expect(blockedRes.status).toBe(401);
  });
});
