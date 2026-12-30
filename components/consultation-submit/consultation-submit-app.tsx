"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { Paperclip } from "lucide-react";
import type {
  ConsultationReceipt,
  PublicConsultationOptions,
  PublicConsultationUser,
} from "@/lib/consultation-submit/types";
import {
  appendValidatedFiles,
  clearStoredDraft,
  continueSameCustomerDraft,
  extractClipboardImageFiles,
  filterSuggestions,
  formatFileBytes,
  freshConsultationDraft,
  loadStoredDraft,
  MAX_DRAFT_FILES,
  saveStoredDraft,
  shanghaiTodayIso,
  type PublicConsultationDraft,
} from "@/lib/consultation-submit/draft-state";
import "./consultation-submit.css";

export type InitialConsultationSession =
  | { ok: true; authenticated: false }
  | {
      ok: true;
      authenticated: true;
      user: PublicConsultationUser;
      options: PublicConsultationOptions;
      recentReceipts: ConsultationReceipt[];
    };

function newClientSubmissionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `sub_${crypto.randomUUID().replace(/-/g, "")}`;
  }
  return `sub_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function ConsultationSubmitApp({
  initialSession,
}: {
  initialSession: InitialConsultationSession;
}) {
  const [authedUser, setAuthedUser] = useState<PublicConsultationUser | null>(
    initialSession.authenticated ? initialSession.user : null,
  );
  const [options, setOptions] = useState<PublicConsultationOptions>(
    initialSession.authenticated
      ? initialSession.options
      : { colleagues: [], customerOptions: [], categories: [], serviceItems: [], updatedAt: "" },
  );
  const [receipts, setReceipts] = useState<ConsultationReceipt[]>(
    initialSession.authenticated ? initialSession.recentReceipts : [],
  );

  // 登录
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");

  // 登记表单
  const [draft, setDraft] = useState<PublicConsultationDraft>(() => freshConsultationDraft());
  const [files, setFiles] = useState<File[]>([]);
  const [clientSubmissionId, setClientSubmissionId] = useState<string>(() => newClientSubmissionId());
  const [draftReady, setDraftReady] = useState(false);
  const [submitBusy, setSubmitBusy] = useState(false);
  const [formError, setFormError] = useState("");
  const [lastSubmitted, setLastSubmitted] = useState<{
    receipt: ConsultationReceipt;
    snapshot: PublicConsultationDraft;
  } | null>(null);

  // 抽屉与联想列表
  const [historyOpen, setHistoryOpen] = useState(false);
  const [refreshBusy, setRefreshBusy] = useState(false);
  const [customerOpen, setCustomerOpen] = useState(false);
  const customerBoxRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const customerListId = useId();
  const categoryListId = useId();
  const serviceListId = useId();
  const colleagueListId = useId();

  useEffect(() => {
    if (!authedUser) {
      setDraftReady(false);
      return;
    }
    setDraft(loadStoredDraft(window.localStorage, authedUser.userId, shanghaiTodayIso()));
    setDraftReady(true);
  }, [authedUser?.userId]);

  useEffect(() => {
    if (!authedUser || !draftReady) return;
    saveStoredDraft(window.localStorage, authedUser.userId, draft);
  }, [authedUser, draft, draftReady]);

  useEffect(() => {
    if (!customerOpen) return;
    const onDown = (event: MouseEvent) => {
      if (!customerBoxRef.current?.contains(event.target as Node)) {
        setCustomerOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [customerOpen]);

  const updateField = <K extends keyof PublicConsultationDraft>(key: K, value: PublicConsultationDraft[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    if (formError) setFormError("");
  };

  async function handleLogin(event: React.FormEvent) {
    event.preventDefault();
    if (authBusy) return;
    if (!username.trim() || password.length < 4) {
      setAuthError("请输入账号和密码");
      return;
    }
    setAuthBusy(true);
    setAuthError("");
    try {
      const response = await fetch("/api/consultation-submit/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const body = (await response.json()) as {
        ok: boolean;
        message?: string;
        user?: PublicConsultationUser;
        options?: PublicConsultationOptions;
        recentReceipts?: ConsultationReceipt[];
      };
      if (!response.ok || !body.ok || !body.user || !body.options) {
        setAuthError(body.message ?? "账号或密码不正确");
        return;
      }
      setPassword("");
      setAuthedUser(body.user);
      setOptions(body.options);
      setReceipts(body.recentReceipts ?? []);
    } catch {
      setAuthError("网络异常，请重试");
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/consultation-submit/logout", { method: "POST" });
    } catch {
      // Ignore
    }
    setAuthedUser(null);
    setOptions({ colleagues: [], customerOptions: [], categories: [], serviceItems: [], updatedAt: "" });
    setReceipts([]);
    setFiles([]);
    setLastSubmitted(null);
    setHistoryOpen(false);
    setFormError("");
  }

  async function refreshReceipts() {
    if (refreshBusy) return;
    setRefreshBusy(true);
    try {
      const res = await fetch("/api/consultation-submit/session", { cache: "no-store" });
      const body = (await res.json()) as InitialConsultationSession;
      if (!body.authenticated) {
        setAuthedUser(null);
        setHistoryOpen(false);
        setAuthError("登录已过期，请重新登录");
        return;
      }
      setOptions(body.options);
      setReceipts(body.recentReceipts);
    } catch {
      // Ignore
    } finally {
      setRefreshBusy(false);
    }
  }

  function addFiles(incoming: File[]) {
    if (!incoming.length) return;
    const checked = appendValidatedFiles(files, incoming);
    setFiles(checked.files);
    setFormError(checked.error);
  }

  function handleFormPaste(event: React.ClipboardEvent) {
    const pastedImages = extractClipboardImageFiles(event.clipboardData?.items, files.length);
    if (!pastedImages.length) return;
    event.preventDefault();
    addFiles(pastedImages);
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!authedUser || submitBusy) return;
    if (!draft.customer.trim()) {
      setFormError("请填写所属企业");
      return;
    }
    if (!draft.question.trim() || !draft.answer.trim()) {
      setFormError("请填写咨询问题与回复答案");
      return;
    }
    if (draft.transferred === "是" && !draft.transferredTo.trim()) {
      setFormError("请填写转询同事姓名");
      return;
    }

    setSubmitBusy(true);
    setFormError("");
    try {
      const formData = new FormData();
      formData.set("clientSubmissionId", clientSubmissionId);
      formData.set("servedAt", draft.servedAt);
      formData.set("customer", draft.customer.trim());
      formData.set("contact", draft.contact.trim());
      formData.set("serviceItem", draft.serviceItem.trim());
      formData.set("category", draft.category.trim());
      formData.set("question", draft.question.trim());
      formData.set("answer", draft.answer.trim());
      formData.set("transferred", draft.transferred);
      formData.set("transferredTo", draft.transferred === "是" ? draft.transferredTo.trim() : "");
      for (const file of files) {
        formData.append("files", file);
      }

      const response = await fetch("/api/consultation-submit/submit", {
        method: "POST",
        body: formData,
      });
      const body = (await response.json()) as {
        ok: boolean;
        message?: string;
        receipt?: ConsultationReceipt;
      };
      if (response.status === 401) {
        setAuthedUser(null);
        setAuthError("登录已过期，请重新登录");
        return;
      }
      if (!response.ok || !body.ok || !body.receipt) {
        setFormError(body.message ?? "提交失败，请重试");
        return;
      }

      const submittedSnapshot = { ...draft };
      const nextDraft = continueSameCustomerDraft(submittedSnapshot);
      clearStoredDraft(window.localStorage, authedUser.userId);
      saveStoredDraft(window.localStorage, authedUser.userId, nextDraft);
      setDraft(nextDraft);
      setFiles([]);
      setClientSubmissionId(newClientSubmissionId());
      setLastSubmitted({ receipt: body.receipt, snapshot: submittedSnapshot });
      setReceipts((prev) => [
        body.receipt!,
        ...prev.filter((item) => item.submissionId !== body.receipt!.submissionId),
      ]);
    } catch {
      setFormError("网络异常，提交未发出，草稿已保留");
    } finally {
      setSubmitBusy(false);
    }
  }

  if (!authedUser) {
    return (
      <div className="cs-shell">
        <main className="cs-login-page">
          <form className="cs-login-card" onSubmit={(e) => void handleLogin(e)}>
            <h1>咨询记录登记</h1>
            <div className="cs-login-fields">
              <input
                className="cs-input"
                aria-label="姓名或手机号"
                name="username"
                autoComplete="username"
                required
                disabled={authBusy}
                placeholder="姓名或手机号"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
              <input
                className="cs-input"
                aria-label="密码"
                type="password"
                name="password"
                autoComplete="current-password"
                required
                disabled={authBusy}
                placeholder="密码"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {authError && (
              <p className="cs-error" role="alert" style={{ marginTop: 12, marginBottom: 0 }}>
                {authError}
              </p>
            )}
            <button type="submit" className="cs-btn-primary" disabled={authBusy} style={{ width: "100%", marginTop: 16 }}>
              {authBusy ? "登录中…" : "登录"}
            </button>
            <p className="cs-login-note">使用数据中台账号密码</p>
          </form>
        </main>
      </div>
    );
  }

  const matchedCustomers = filterSuggestions(options.customerOptions, draft.customer, 10);
  const colleagueSuggestions = options.colleagues.filter((name) => name !== authedUser.name);

  return (
    <div className="cs-shell">
      <header className="cs-topbar">
        <div className="cs-topbar-inner">
          <h1 className="cs-topbar-title">咨询记录登记</h1>
          <div className="cs-topbar-actions">
            <span>{authedUser.name}</span>
            {receipts.length > 0 && (
              <button
                type="button"
                className="cs-link-btn cs-link-strong cs-num"
                onClick={() => {
                  setHistoryOpen(true);
                  void refreshReceipts();
                }}
              >
                记录 ({receipts.length})
              </button>
            )}
            <button type="button" className="cs-link-btn" onClick={() => void handleLogout()}>
              退出
            </button>
          </div>
        </div>
      </header>

      <main className="cs-main">
        {lastSubmitted && (
          <div className="cs-success-bar" role="status">
            <span>已提交「{lastSubmitted.receipt.customer}」</span>
            <div className="cs-success-actions">
              <button
                type="button"
                className="cs-mini-btn"
                onClick={() => {
                  setDraft(continueSameCustomerDraft(lastSubmitted.snapshot));
                  setLastSubmitted(null);
                }}
              >
                继续记这家
              </button>
              <button
                type="button"
                className="cs-mini-link"
                onClick={() => {
                  const clean = freshConsultationDraft();
                  setDraft(clean);
                  saveStoredDraft(window.localStorage, authedUser.userId, clean);
                  setLastSubmitted(null);
                }}
              >
                换一家
              </button>
            </div>
          </div>
        )}

        <section className="cs-card" aria-label="咨询记录表单">
          {formError && (
            <p className="cs-error" role="alert">
              {formError}
            </p>
          )}

          <form className="cs-form" onSubmit={(e) => void handleSubmit(e)} onPaste={handleFormPaste}>
            <div className="cs-row-primary">
              <div className="cs-field" ref={customerBoxRef}>
                <label className="cs-label" htmlFor="cs-customer-input">
                  所属企业<span className="cs-req">*</span>
                </label>
                <input
                  id="cs-customer-input"
                  className="cs-input"
                  name="customer"
                  autoComplete="off"
                  role="combobox"
                  aria-expanded={customerOpen && matchedCustomers.length > 0}
                  aria-controls={customerListId}
                  required
                  maxLength={200}
                  disabled={submitBusy}
                  placeholder="输入或搜索企业名称"
                  value={draft.customer}
                  onFocus={() => setCustomerOpen(true)}
                  onChange={(e) => {
                    updateField("customer", e.target.value);
                    setCustomerOpen(true);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") setCustomerOpen(false);
                  }}
                />
                {customerOpen && matchedCustomers.length > 0 && (
                  <ul id={customerListId} className="cs-combo-list" role="listbox" aria-label="企业列表">
                    {matchedCustomers.map((name) => (
                      <li key={name} role="option" aria-selected={draft.customer === name}>
                        <button
                          type="button"
                          className="cs-combo-option"
                          onClick={() => {
                            updateField("customer", name);
                            setCustomerOpen(false);
                          }}
                        >
                          {name}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <label className="cs-field">
                <span className="cs-label">
                  服务时间<span className="cs-req">*</span>
                </span>
                <input
                  className="cs-input cs-num"
                  type="date"
                  name="servedAt"
                  required
                  disabled={submitBusy}
                  value={draft.servedAt}
                  onChange={(e) => updateField("servedAt", e.target.value)}
                />
              </label>
            </div>

            <label className="cs-field">
              <span className="cs-label">
                咨询问题<span className="cs-req">*</span>
              </span>
              <textarea
                className="cs-textarea"
                name="question"
                required
                maxLength={20000}
                disabled={submitBusy}
                placeholder="客户提出的问题"
                value={draft.question}
                onChange={(e) => updateField("question", e.target.value)}
              />
            </label>

            <label className="cs-field">
              <span className="cs-label">
                回复答案<span className="cs-req">*</span>
              </span>
              <textarea
                className="cs-textarea cs-textarea-answer"
                name="answer"
                required
                maxLength={20000}
                disabled={submitBusy}
                placeholder="给出的解答"
                value={draft.answer}
                onChange={(e) => updateField("answer", e.target.value)}
              />
            </label>

            <div className="cs-row-meta">
              <label className="cs-field">
                <span className="cs-label cs-label-muted">咨询人</span>
                <input
                  className="cs-input"
                  name="contact"
                  autoComplete="off"
                  maxLength={100}
                  disabled={submitBusy}
                  placeholder="选填"
                  value={draft.contact}
                  onChange={(e) => updateField("contact", e.target.value)}
                />
              </label>

              <label className="cs-field">
                <span className="cs-label cs-label-muted">问题类别</span>
                <input
                  className="cs-input"
                  list={categoryListId}
                  name="category"
                  autoComplete="off"
                  maxLength={100}
                  disabled={submitBusy}
                  placeholder="选填"
                  value={draft.category}
                  onChange={(e) => updateField("category", e.target.value)}
                />
                <datalist id={categoryListId}>
                  {options.categories.map((cat) => (
                    <option key={cat} value={cat} />
                  ))}
                </datalist>
              </label>

              <label className="cs-field">
                <span className="cs-label cs-label-muted">服务事项</span>
                <input
                  className="cs-input"
                  list={serviceListId}
                  name="serviceItem"
                  autoComplete="off"
                  maxLength={200}
                  disabled={submitBusy}
                  placeholder="选填"
                  value={draft.serviceItem}
                  onChange={(e) => updateField("serviceItem", e.target.value)}
                />
                <datalist id={serviceListId}>
                  {options.serviceItems.map((item) => (
                    <option key={item} value={item} />
                  ))}
                </datalist>
              </label>
            </div>

            <div className="cs-tools-row">
              <div className="cs-tools-left">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                  hidden
                  disabled={submitBusy}
                  onChange={(e) => {
                    addFiles(Array.from(e.target.files ?? []));
                    e.target.value = "";
                  }}
                />
                <button
                  type="button"
                  className="cs-attach-btn cs-num"
                  disabled={submitBusy || files.length >= MAX_DRAFT_FILES}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Paperclip size={13} aria-hidden="true" />
                  添加附件 ({files.length}/{MAX_DRAFT_FILES})
                </button>

                <label className="cs-checkbox-line">
                  <input
                    type="checkbox"
                    checked={draft.transferred === "是"}
                    disabled={submitBusy}
                    onChange={(e) => {
                      const on = e.target.checked;
                      setDraft((prev) => ({
                        ...prev,
                        transferred: on ? "是" : "否",
                        transferredTo: on ? prev.transferredTo : "",
                      }));
                    }}
                  />
                  <span>转咨询</span>
                </label>
              </div>

              {draft.transferred === "是" && (
                <div className="cs-transfer-input">
                  <input
                    className="cs-input"
                    aria-label="转询同事姓名"
                    list={colleagueListId}
                    name="transferredTo"
                    required
                    maxLength={100}
                    disabled={submitBusy}
                    placeholder="转询同事姓名"
                    value={draft.transferredTo}
                    onChange={(e) => updateField("transferredTo", e.target.value)}
                  />
                  <datalist id={colleagueListId}>
                    {colleagueSuggestions.map((name) => (
                      <option key={name} value={name} />
                    ))}
                  </datalist>
                </div>
              )}
            </div>

            {files.length > 0 && (
              <ul className="cs-file-list" aria-label="待上传附件">
                {files.map((file, idx) => (
                  <li key={`${file.name}-${file.size}-${idx}`} className="cs-file-row">
                    <span className="cs-file-name" title={file.name}>
                      {file.name}（{formatFileBytes(file.size)}）
                    </span>
                    <button
                      type="button"
                      className="cs-file-remove"
                      disabled={submitBusy}
                      onClick={() => setFiles((prev) => prev.filter((_, i) => i !== idx))}
                    >
                      移除
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="cs-submit-bar">
              <button type="submit" className="cs-btn-primary" disabled={submitBusy}>
                {submitBusy ? "提交中…" : "提交"}
              </button>
            </div>
          </form>
        </section>
      </main>

      {historyOpen && (
        <div
          className="cs-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="近期提交记录"
          onClick={(e) => {
            if (e.target === e.currentTarget) setHistoryOpen(false);
          }}
        >
          <div className="cs-drawer">
            <div className="cs-drawer-head">
              <h2>近期提交记录</h2>
              <button type="button" className="cs-link-btn" onClick={() => setHistoryOpen(false)}>
                关闭
              </button>
            </div>
            <div className="cs-drawer-body">
              <ul className="cs-receipt-list">
                {receipts.map((item) => (
                  <li key={item.submissionId} className="cs-receipt-item">
                    <div className="cs-receipt-top">
                      <span className="cs-receipt-customer">{item.customer}</span>
                      <span className={`cs-badge ${item.status === "synced" ? "cs-badge-synced" : "cs-badge-pending"}`}>
                        {item.status === "synced" ? "已入中台" : "待同步"}
                      </span>
                    </div>
                    <p className="cs-receipt-summary">{item.questionSummary}</p>
                    <span className="cs-receipt-meta cs-num">{item.servedAt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
