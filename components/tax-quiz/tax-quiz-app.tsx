"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PASS_SCORE, type Answers, type Attempt, type Bank, type Mode, type Question, type TaxQuizUser } from "@/lib/tax-quiz/types";
import {
  buildMock,
  buildPractice,
  formatClock,
  formatMinutes,
  grade,
  isCorrect,
  isMulti,
  maskPhone,
  optionLetter,
  percent,
  readLocal,
  saveAttempt,
  updateLocal,
} from "@/lib/tax-quiz/logic";
import "../folk-quiz/folk-quiz.css";
import "./tax-quiz.css";

const TITLE = "税务师刷题台";
const SIZES = [20, 50, "all"] as const;

type Screen = "intro" | "quiz" | "result";
type BankState = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; bank: Bank };
type SyncState = "saving" | "saved" | "error";

type Result = {
  attempt: Attempt;
  answers: Answers;
  questions: Question[];
  syncState: SyncState;
  syncMessage?: string;
};

function Chevron() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M11.5 3.5 6 9l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Trophy() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <path d="M11 7h14v8.2a7 7 0 0 1-14 0V7Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 9H7.5A3.5 3.5 0 0 0 11 14.2M25 9h3.5A3.5 3.5 0 0 1 25 14.2M18 22.2V26M13.5 29h9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function ResultScreen({
  result,
  onAgain,
  onRetrySync,
}: {
  result: Result;
  onAgain: () => void;
  onRetrySync: () => void;
}) {
  const [filter, setFilter] = useState<"wrong" | "all">(
    result.attempt.wrong + result.attempt.unanswered > 0 ? "wrong" : "all",
  );
  const attempt = result.attempt;
  const rows = useMemo(() => {
    const reviewed = result.questions.map((question, index) => ({
      question,
      index,
      chosen: result.answers[question.id] ?? [],
      ok: isCorrect(question, result.answers[question.id]),
    }));
    return filter === "wrong" ? reviewed.filter((item) => !item.ok) : reviewed;
  }, [filter, result.answers, result.questions]);

  const passed = attempt.score >= PASS_SCORE;
  const stampTone = attempt.score >= 80 ? "is-good" : passed ? "is-mid" : "is-low";
  const note =
    attempt.score >= 80
      ? "高分通过合格线"
      : passed
        ? "已达 60 分合格线，可继续巩固错题"
        : "未达 60 分合格线，建议重点复盘错题";

  return (
    <main id="main" className="quiz-page finish">
      <div className="frame">
        <div className="finish-hero">
          <span className="trophy"><Trophy /></span>
          <h1>答题完成</h1>
          <p>{attempt.name}，你已完成 {attempt.total} 道题</p>
        </div>

        <section className="rank-card tax-stamp-card">
          <div className={`tax-stamp ${stampTone}`}>
            <span className="tax-stamp-score">{attempt.score}</span>
            <span className="tax-stamp-unit">分</span>
          </div>
          <div className="tax-stamp-note">
            <b>{note}</b>
            <span className="tax-stamp-scope">{attempt.scope}</span>
            <span className={`tax-sync-badge is-${result.syncState}`}>
              {result.syncState === "saving"
                ? "正在同步成绩到云端台账…"
                : result.syncState === "saved"
                  ? "成绩已同步到云端台账"
                  : result.syncMessage || "云端同步失败，已暂存本机"}
            </span>
          </div>
        </section>

        {result.syncState === "error" && (
          <button className="secondary tax-retry-sync" type="button" onClick={onRetrySync}>
            重新同步到云端台账
          </button>
        )}

        <div className="stat-grid">
          <div><span>答对题数</span><b className="good">{attempt.correct} / {attempt.total}</b></div>
          <div><span>答错题数</span><b className="bad">{attempt.wrong} 道</b></div>
          <div><span>未答</span><b>{attempt.unanswered} 道</b></div>
          <div><span>用时</span><b className="net">{formatMinutes(attempt.durationSeconds)}</b></div>
        </div>

        <p className="formula">
          正确率 {percent(attempt.correct, attempt.total)}% · 100 分制 {PASS_SCORE} 分合格（对应真实考试 140 分制 84 分合格）
        </p>

        <section className="tax-review">
          <div className="tax-review-head">
            <h2>逐题回顾</h2>
            <div className="tax-review-tabs">
              <button type="button" className={filter === "wrong" ? "is-on" : ""} onClick={() => setFilter("wrong")}>
                只看错题
              </button>
              <button type="button" className={filter === "all" ? "is-on" : ""} onClick={() => setFilter("all")}>
                全部
              </button>
            </div>
          </div>

          {rows.length === 0 ? (
            <p className="tax-empty">没有错题，这一轮全对。</p>
          ) : (
            <ol className="tax-review-list">
              {rows.map((item) => (
                <li key={item.question.id} className={`tax-review-item ${item.ok ? "is-good" : "is-bad"}`}>
                  <div className="tax-review-meta">
                    <span className="tax-review-index">{String(item.index + 1).padStart(2, "0")}</span>
                    <span className={`tag ${item.ok ? "tag-good" : "tag-bad"}`}>
                      {item.ok ? "正确" : item.chosen.length === 0 ? "未答" : "错误"}
                    </span>
                  </div>
                  <p className="tax-review-stem">{item.question.stem}</p>
                  <p className="tax-review-answer">
                    你的答案 <b>{item.chosen.length > 0 ? item.chosen.join("") : "—"}</b>
                    <span> · </span>
                    标准答案 <b>{item.question.answer.join("")}</b>
                  </p>
                  {item.question.explanation && (
                    <details open={!item.ok}>
                      <summary>解析</summary>
                      <p className="tax-review-explain">{item.question.explanation}</p>
                    </details>
                  )}
                </li>
              ))}
            </ol>
          )}
        </section>

        <button className="primary" type="button" onClick={onAgain}>再答一次</button>
      </div>
    </main>
  );
}

export function TaxQuizApp() {
  const [screen, setScreen] = useState<Screen>("intro");
  const [user, setUser] = useState<TaxQuizUser | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [error, setError] = useState("");
  const [state, setState] = useState<BankState>({ status: "loading" });
  const [scope, setScope] = useState<string>("all");
  const [mode, setMode] = useState<Mode>("practice");
  const [size, setSize] = useState<number | "all">(20);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [draft, setDraft] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  const questionsRef = useRef<Question[]>([]);
  const startedAtRef = useRef(0);
  const answersRef = useRef<Answers>({});
  const finishingRef = useRef(false);
  const usernameRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  answersRef.current = answers;
  const questions = questionsRef.current;
  const current = questions[index];
  const answered = current ? (answers[current.id]?.length ?? 0) > 0 : false;

  useEffect(() => {
    let active = true;
    fetch("/tax-quiz/bank.json")
      .then((response) => {
        if (!response.ok) throw new Error(`题库加载失败（HTTP ${response.status}）`);
        return response.json() as Promise<Bank>;
      })
      .then((bank) => {
        if (active) setState({ status: "ready", bank });
      })
      .catch((cause: unknown) => {
        if (active) {
          setState({ status: "error", message: cause instanceof Error ? cause.message : "题库加载失败" });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const savedUsername = readLocal().prefs.username;
    if (savedUsername) setUsername(savedUsername);

    let active = true;
    fetch("/api/tax-quiz/session", { cache: "no-store" })
      .then((response) => response.json() as Promise<{ ok: boolean; user?: TaxQuizUser | null }>)
      .then((payload) => {
        if (!active) return;
        if (payload.ok && payload.user) {
          setUser(payload.user);
          setUsername(payload.user.username);
        }
      })
      .catch(() => {
        // 忽略会话探活失败，保持未登录表单
      })
      .finally(() => {
        if (active) setSessionChecked(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (screen !== "quiz") return;
    const timer = window.setInterval(() => {
      setSeconds(Math.floor((Date.now() - startedAtRef.current) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen]);

  useEffect(() => {
    if (screen !== "quiz") return;
    const onLeave = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [screen]);

  const banks = state.status === "ready" ? state.bank.banks : [];
  const subjectOptions = useMemo(() => {
    if (state.status !== "ready") return [];
    const counts = new Map<string, number>();
    for (const meta of state.bank.banks) {
      for (const subject of meta.subjects) {
        counts.set(subject.name, (counts.get(subject.name) ?? 0) + subject.count);
      }
    }
    return [...counts.entries()].map(([label, count]) => ({ label, count }));
  }, [state]);

  const scopeCount = useMemo(() => {
    if (state.status !== "ready") return 0;
    const bankFilter = scope === "all" ? null : scope;
    return state.bank.questions.filter((q) => (bankFilter ? q.bank === bankFilter : true)).length;
  }, [scope, state]);

  function handleModeChange(nextMode: Mode) {
    setMode(nextMode);
    // 练习默认 20 题，模拟考默认 50 题
    setSize(nextMode === "mock" ? 50 : 20);
  }

  async function logout() {
    try {
      await fetch("/api/tax-quiz/session", { method: "DELETE" });
    } catch {
      // ignore
    }
    setUser(null);
    setPassword("");
    setError("");
  }

  const persistAttemptToCloud = useCallback(async (attempt: Attempt) => {
    setResult((prev) => (prev ? { ...prev, syncState: "saving", syncMessage: undefined } : prev));
    try {
      const response = await fetch("/api/tax-quiz/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: attempt.mode,
          bankScope: attempt.bankScope ?? "all",
          subject: attempt.subject,
          scope: attempt.scope,
          total: attempt.total,
          correct: attempt.correct,
          wrong: attempt.wrong,
          unanswered: attempt.unanswered,
          score: attempt.score,
          durationSeconds: attempt.durationSeconds,
          byType: attempt.byType ?? [],
        }),
      });
      const payload = (await response.json()) as { ok: boolean; attempt?: Attempt; message?: string };
      if (!response.ok || !payload.ok) {
        setResult((prev) =>
          prev
            ? {
                ...prev,
                syncState: "error",
                syncMessage: payload.message || `云端同步失败（HTTP ${response.status}）`,
              }
            : prev,
        );
        return;
      }
      const savedAttempt = payload.attempt ?? attempt;
      setResult((prev) =>
        prev
          ? {
              ...prev,
              attempt: savedAttempt,
              syncState: "saved",
              syncMessage: undefined,
            }
          : prev,
      );
    } catch {
      setResult((prev) =>
        prev
          ? {
              ...prev,
              syncState: "error",
              syncMessage: "网络异常，未能同步到云端台账",
            }
          : prev,
      );
    }
  }, []);

  async function start(event: FormEvent) {
    event.preventDefault();
    if (state.status !== "ready" || authBusy) return;

    let activeUser = user;
    if (!activeUser) {
      const trimmedUsername = username.trim();
      if (!trimmedUsername) {
        setError("请填写内部账号");
        usernameRef.current?.focus();
        return;
      }
      if (password.length < 4) {
        setError("请填写登录密码");
        passwordRef.current?.focus();
        return;
      }

      setAuthBusy(true);
      setError("");
      try {
        const response = await fetch("/api/tax-quiz/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username: trimmedUsername, password }),
        });
        const payload = (await response.json()) as { ok: boolean; user?: TaxQuizUser; message?: string };
        if (!response.ok || !payload.ok || !payload.user) {
          setError(payload.message ?? "账号或密码不正确");
          return;
        }
        activeUser = payload.user;
        setUser(payload.user);
        setPassword("");
      } catch {
        setError("网络异常，登录校验失败，请稍后重试");
        return;
      } finally {
        setAuthBusy(false);
      }
    }

    updateLocal((data) => {
      data.prefs.username = activeUser.username;
      data.prefs.name = activeUser.name;
    });

    const selectedBanks = scope === "all" ? state.bank.banks.map((item) => item.name) : [scope];
    const allSubjects = subjectOptions.map((item) => item.label);

    const chosen =
      mode === "mock"
        ? buildMock(state.bank, {
            banks: selectedBanks,
            subjects: allSubjects,
            size: size === "all" ? scopeCount : size,
          })
        : buildPractice(state.bank, {
            banks: selectedBanks,
            subject: "all",
            chapterNos: [],
            types: ["单选", "多选", "计算", "综合"],
            size,
            shuffle: true,
          });

    if (chosen.length === 0) {
      setError("这个范围内没有题目");
      return;
    }

    questionsRef.current = chosen;
    setError("");
    setAnswers({});
    setDraft([]);
    setIndex(0);
    setRevealed(false);
    setResult(null);
    setSeconds(0);
    finishingRef.current = false;
    startedAtRef.current = Date.now();
    setScreen("quiz");
  }

  const submit = useCallback(
    (elapsed: number) => {
      if (finishingRef.current) return;
      finishingRef.current = true;
      const currentQuestions = questionsRef.current;
      const currentAnswers = answersRef.current;
      const graded = grade(currentQuestions, currentAnswers, elapsed);
      const attempt: Attempt = {
        id: crypto.randomUUID(),
        mode,
        userId: user?.userId,
        username: user?.username,
        name: user?.name || "内部学员",
        phone: user?.phone,
        bankScope: scope,
        subject: scope === "all" ? "两套题库" : scope,
        scope: `${scope === "all" ? "两套题库" : scope} · ${currentQuestions.length} 题`,
        total: graded.total,
        correct: graded.correct,
        wrong: graded.wrong,
        unanswered: graded.unanswered,
        score: graded.score,
        passed: graded.score >= PASS_SCORE,
        durationSeconds: Math.round(elapsed),
        submittedAt: new Date().toISOString(),
        byType: graded.byType,
      };
      saveAttempt(attempt);
      setResult({ attempt, answers: currentAnswers, questions: currentQuestions, syncState: "saving" });
      setScreen("result");
      void persistAttemptToCloud(attempt);
    },
    [mode, persistAttemptToCloud, scope, user],
  );

  function toggle(letter: string) {
    if (!current) return;
    const existing = answers[current.id] ?? [];

    if (mode === "practice" && existing.length > 0) return;

    if (isMulti(current)) {
      if (mode === "practice") {
        setDraft((value) =>
          value.includes(letter) ? value.filter((item) => item !== letter) : [...value, letter].sort(),
        );
        return;
      }
      const next = existing.includes(letter)
        ? existing.filter((item) => item !== letter)
        : [...existing, letter].sort();
      setAnswers((value) => ({ ...value, [current.id]: next }));
      return;
    }

    const next = existing[0] === letter && mode === "mock" ? [] : [letter];
    setAnswers((value) => ({ ...value, [current.id]: next }));
    if (mode === "practice") setRevealed(true);
  }

  function confirmDraft() {
    if (!current || draft.length === 0) return;
    setAnswers((value) => ({ ...value, [current.id]: [...draft].sort() }));
    setDraft([]);
    setRevealed(true);
  }

  function prev() {
    if (mode !== "mock" || index === 0) return;
    setIndex((value) => value - 1);
    setDraft([]);
    setRevealed(false);
  }

  function next() {
    if (mode === "practice" && !answered) return;
    if (index === questions.length - 1) {
      if (mode === "mock") {
        const unansweredCount = questions.filter((q) => (answersRef.current[q.id]?.length ?? 0) === 0).length;
        if (unansweredCount > 0 && !window.confirm(`还有 ${unansweredCount} 题未作答，确定现在交卷吗？`)) {
          return;
        }
      }
      submit(seconds);
      return;
    }
    setIndex((value) => value + 1);
    setDraft([]);
    setRevealed(false);
  }

  function leaveQuiz() {
    if (!window.confirm("离开后，这次答题不会保存。")) return;
    finishingRef.current = true;
    setScreen("intro");
    setAnswers({});
    setDraft([]);
    setIndex(0);
    setRevealed(false);
  }

  const shown = draft.length > 0 ? draft : (current ? answers[current.id] ?? [] : []);
  const currentAnswersList = current ? answers[current.id] ?? [] : [];
  const correctNow = current ? isCorrect(current, currentAnswersList) : false;

  if (state.status === "loading" || !sessionChecked) {
    return (
      <div className="folk-quiz">
        <main className="login-page">
          <p className="notice">正在载入题库…</p>
        </main>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="folk-quiz">
        <main className="login-page">
          <div className="login">
            <h1>{TITLE}</h1>
            <p className="error" role="alert">{state.message}</p>
            <button className="primary" type="button" onClick={() => window.location.reload()}>重新加载</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="folk-quiz">
      <a className="skip" href="#main">跳到主要内容</a>

      {screen === "intro" && (
        <main id="main" className="login-page txq-page">
          <form className="txq-form" onSubmit={(event) => void start(event)}>
            <header className="txq-brand">
              <span className="txq-mark" aria-hidden="true">税</span>
              <div className="txq-brand-text">
                <h1>{TITLE}</h1>
                <p>2026 版 · 内部专属 · {state.bank.total} 道客观题</p>
              </div>
            </header>

            <section className="txq-card">
              {user ? (
                <div className="txq-user-bar">
                  <div>
                    <b>{user.name}</b>
                    <span>
                      {user.username}
                      {user.phone ? ` · ${maskPhone(user.phone)}` : ""}
                    </span>
                  </div>
                  <button type="button" className="txq-switch-btn" onClick={() => void logout()}>
                    切换账号
                  </button>
                </div>
              ) : (
                <div className="txq-fields">
                  <label className="txq-field">
                    <span>内部账号</span>
                    <input
                      ref={usernameRef}
                      value={username}
                      onChange={(event) => setUsername(event.target.value)}
                      name="username"
                      placeholder="使用数据中台 / 每日一练账号"
                      autoComplete="username"
                      maxLength={100}
                      aria-invalid={error === "请填写内部账号"}
                    />
                  </label>
                  <label className="txq-field">
                    <span>密码</span>
                    <input
                      ref={passwordRef}
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      type="password"
                      name="password"
                      placeholder="输入登录密码"
                      autoComplete="current-password"
                      maxLength={256}
                      aria-invalid={error === "请填写登录密码"}
                    />
                  </label>
                </div>
              )}

              <div className="txq-group">
                <div className="txq-group-head">
                  <h2>题库范围</h2>
                  <span>{scopeCount} 题可选</span>
                </div>
                <div className="txq-seg" role="radiogroup" aria-label="题库范围">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={scope === "all"}
                    className="txq-seg-item txq-seg-item--wide"
                    onClick={() => setScope("all")}
                  >
                    <b>两套题库</b>
                    <i>{state.bank.total} 题</i>
                  </button>
                  {banks.map((meta) => (
                    <button
                      key={meta.name}
                      type="button"
                      role="radio"
                      aria-checked={scope === meta.name}
                      className="txq-seg-item"
                      onClick={() => setScope(meta.name)}
                    >
                      <b>{meta.name}</b>
                      <i>{meta.count} 题</i>
                    </button>
                  ))}
                </div>
                <p className="txq-meta">
                  {subjectOptions.map((item) => `${item.label} ${item.count}`).join(" · ")}
                </p>
              </div>

              <div className="txq-group">
                <div className="txq-group-head">
                  <h2>答题模式</h2>
                </div>
                <div className="txq-seg" role="radiogroup" aria-label="答题模式">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={mode === "practice"}
                    className="txq-seg-item"
                    onClick={() => handleModeChange("practice")}
                  >
                    <b>练习</b>
                    <i>默认 20 题 · 答完即看解析</i>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={mode === "mock"}
                    className="txq-seg-item"
                    onClick={() => handleModeChange("mock")}
                  >
                    <b>模拟考</b>
                    <i>默认 50 题 · 按真题配比组卷</i>
                  </button>
                </div>
              </div>

              <div className="txq-group">
                <div className="txq-group-head">
                  <h2>本次题量</h2>
                  <span>不限时 · 60 分合格</span>
                </div>
                <div className="txq-seg txq-seg-3" role="radiogroup" aria-label="本次题量">
                  {SIZES.map((value) => (
                    <button
                      key={String(value)}
                      type="button"
                      role="radio"
                      aria-checked={size === value}
                      className="txq-seg-item txq-seg-item--center"
                      onClick={() => setSize(value)}
                    >
                      <b>{value === "all" ? "全部" : `${value} 题`}</b>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {error && <p className="error" role="alert">{error}</p>}

            <div className="txq-cta-bar">
              <button className="txq-cta" type="submit" disabled={authBusy}>
                {authBusy ? "正在校验账号…" : "开始答题"}
              </button>
              <p className="txq-foot">仅限内部名单账号使用 · 交卷自动同步成绩至云端台账</p>
            </div>
          </form>
        </main>
      )}

      {screen === "quiz" && current && (
        <main id="main" className="quiz-page">
          <div className="frame">
            <header className="top">
              <button className="back" type="button" aria-label="返回" onClick={leaveQuiz}>
                <Chevron />
              </button>
              <h1>{TITLE}</h1>
              <span />
            </header>
            <div className="status">
              <span>已用 {formatClock(seconds)}</span>
              <span>{index + 1}/{questions.length}</span>
            </div>
            <section className="sheet">
              <p className="kind">
                {current.type}
                {isMulti(current) ? " · 多选" : " · 单选"}
                {current.material ? " · 含共用材料" : ""}
              </p>
              {current.material && (
                <details className="tax-material" open>
                  <summary>共用材料</summary>
                  <p>{current.material}</p>
                </details>
              )}
              <h2>{current.stem}</h2>

              <div className="options">
                {current.options.map((option, optionIndex) => {
                  const letter = optionLetter(optionIndex);
                  const picked = shown.includes(letter);
                  const multi = isMulti(current);
                  const revealThis = mode === "practice" && revealed;
                  const isAnswer = current.answer.includes(letter);
                  const optionState = revealThis
                    ? isAnswer
                      ? "is-correct"
                      : picked
                        ? "is-wrong"
                        : ""
                    : picked
                      ? "selected"
                      : "";
                  return (
                    <button
                      key={letter}
                      type="button"
                      className={`option ${optionState}`}
                      onClick={() => toggle(letter)}
                      disabled={mode === "practice" && revealed}
                      aria-pressed={picked}
                    >
                      <span className="txq-option-body">
                        <i className={`txq-option-mark ${multi ? "is-multi" : "is-single"}`} aria-hidden="true">
                          {letter}
                        </i>
                        <span>{option}</span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {mode === "practice" && isMulti(current) && !revealed && (
                <button
                  className="primary txq-confirm-btn"
                  type="button"
                  onClick={confirmDraft}
                  disabled={draft.length === 0}
                >
                  确定答案
                </button>
              )}

              {mode === "practice" && revealed && (
                <section className="explain">
                  <h3>{correctNow ? "答对了" : "答错了"}</h3>
                  <p>
                    标准答案 {current.answer.join("")}
                    {shown.length > 0 && ` · 你选了 ${shown.join("")}`}
                  </p>
                  {current.explanation && <p>{current.explanation}</p>}
                </section>
              )}

              {mode === "mock" ? (
                <div className="txq-nav-actions">
                  <button className="secondary" type="button" onClick={prev} disabled={index === 0}>
                    上一题
                  </button>
                  <button className="primary" type="button" onClick={next}>
                    {index === questions.length - 1 ? "交卷" : "下一题"}
                  </button>
                </div>
              ) : (
                <button className="primary" type="button" onClick={next} disabled={!revealed}>
                  {index === questions.length - 1 ? "交卷" : "下一题"}
                </button>
              )}
            </section>
          </div>
        </main>
      )}

      {screen === "result" && result && (
        <ResultScreen
          result={result}
          onRetrySync={() => void persistAttemptToCloud(result.attempt)}
          onAgain={() => {
            setScreen("intro");
            setResult(null);
            setAnswers({});
            setDraft([]);
            setIndex(0);
            setRevealed(false);
            finishingRef.current = false;
          }}
        />
      )}
    </div>
  );
}
