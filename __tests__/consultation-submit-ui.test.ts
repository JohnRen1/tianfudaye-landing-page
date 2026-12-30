import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  appendValidatedFiles,
  clearStoredDraft,
  continueSameCustomerDraft,
  extractClipboardImageFiles,
  filterSuggestions,
  freshConsultationDraft,
  loadStoredDraft,
  saveStoredDraft,
} from "@/lib/consultation-submit/draft-state";
import { ConsultationSubmitApp } from "@/components/consultation-submit/consultation-submit-app";

class MemoryStorage {
  private map = new Map<string, string>();
  getItem(key: string) {
    return this.map.get(key) ?? null;
  }
  setItem(key: string, value: string) {
    this.map.set(key, value);
  }
  removeItem(key: string) {
    this.map.delete(key);
  }
}

describe("public consultation dual-end UI seam", () => {
  it("isolates auto-saved drafts per userId and supports continue-same-customer vs fresh reset", () => {
    const storage = new MemoryStorage();
    const initial = {
      ...freshConsultationDraft("2026-12-29"),
      customer: "远景医疗",
      contact: "王财务",
      category: "增值税",
      serviceItem: "常年财税顾问",
      question: "高铁上写了一半的问题",
      answer: "写了一半的答复",
      transferred: "是" as const,
      transferredTo: "周洲",
    };

    saveStoredDraft(storage, "u-1", initial);
    expect(loadStoredDraft(storage, "u-2", "2026-12-29").question).toBe("");
    expect(loadStoredDraft(storage, "u-1", "2026-12-29").question).toBe("高铁上写了一半的问题");

    const nextSameClient = continueSameCustomerDraft(initial);
    expect(nextSameClient.customer).toBe("远景医疗");
    expect(nextSameClient.servedAt).toBe("2026-12-29");
    expect(nextSameClient.contact).toBe("王财务");
    expect(nextSameClient.serviceItem).toBe("常年财税顾问");
    expect(nextSameClient.question).toBe("");
    expect(nextSameClient.answer).toBe("");
    expect(nextSameClient.transferred).toBe("否");
    expect(nextSameClient.transferredTo).toBe("");

    clearStoredDraft(storage, "u-1");
    expect(loadStoredDraft(storage, "u-1", "2026-12-29").customer).toBe("");
  });

  it("enforces <=3 files and <=5MB attachment rules and extracts pasted clipboard screenshots", () => {
    const f1 = new File(["aaa"], "shot1.png", { type: "image/png" });
    const f2 = new File(["bbb"], "shot2.png", { type: "image/png" });
    const f3 = new File(["ccc"], "shot3.png", { type: "image/png" });
    const f4 = new File(["ddd"], "shot4.png", { type: "image/png" });

    const r1 = appendValidatedFiles([f1, f2], [f3]);
    expect(r1.error).toBe("");
    expect(r1.files).toHaveLength(3);

    const rTooMany = appendValidatedFiles(r1.files, [f4]);
    expect(rTooMany.files).toHaveLength(3);
    expect(rTooMany.error).toContain("最多");

    const huge = new File([new Uint8Array(5 * 1024 * 1024 + 10)], "huge.png", { type: "image/png" });
    const rHuge = appendValidatedFiles([], [huge]);
    expect(rHuge.files).toHaveLength(0);
    expect(rHuge.error).toContain("5 MB");

    const unnamedBlob = new File(["clip-img"], "image.png", { type: "image/png" });
    const extracted = extractClipboardImageFiles(
      [{ kind: "file", type: "image/png", getAsFile: () => unnamedBlob }],
      2,
    );
    expect(extracted).toHaveLength(1);
    expect(extracted[0]?.name).toMatch(/^粘贴截图-3\.png$/);

    expect(filterSuggestions(["远景医疗", "华海科技", "远东制造"], "远")).toEqual(["远景医疗", "远东制造"]);
  });

  it("renders unauthenticated login gate cleanly and authenticated dual-end workspace with sync status list", () => {
    const loginHtml = renderToStaticMarkup(
      React.createElement(ConsultationSubmitApp, {
        initialSession: { ok: true, authenticated: false },
      }),
    );
    expect(loginHtml).toContain("咨询记录登记");
    expect(loginHtml).toContain("使用数据中台账号密码");
    expect(loginHtml).not.toContain("员工身份核验");
    expect(loginHtml).not.toContain("远景医疗");

    const authedHtml = renderToStaticMarkup(
      React.createElement(ConsultationSubmitApp, {
        initialSession: {
          ok: true,
          authenticated: true,
          user: { userId: "u-1", name: "张帆", username: "zhangfan" },
          options: {
            colleagues: ["周洲", "张帆"],
            customerOptions: ["远景医疗"],
            categories: ["增值税"],
            serviceItems: ["常年财税顾问"],
            updatedAt: "2026-12-29T10:00:00+08:00",
          },
          recentReceipts: [
            {
              submissionId: "sub-1",
              userId: "u-1",
              customer: "远景医疗",
              servedAt: "2026-12-29",
              questionSummary: "留抵退税怎么申请",
              attachmentCount: 1,
              submittedAt: "2026-12-29T10:05:00Z",
              status: "synced",
            },
          ],
        },
      }),
    );
    expect(authedHtml).toContain("张帆");
    expect(authedHtml).toContain("所属企业");
    expect(authedHtml).toContain("咨询问题");
    expect(authedHtml).toContain("回复答案");
    expect(authedHtml).toContain("记录 (1)");
    expect(authedHtml).not.toContain("本机草稿已存");
    expect(authedHtml).not.toContain("支持粘贴微信原话");
  });
});
