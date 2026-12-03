"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Answers, Attempt, Bank, Question } from "@/lib/tax-quiz/types";
import {
  buildPractice,
  formatClock,
  formatMinutes,
  grade,
  isCorrect,
  isMulti,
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
type Mode = "practice" | "mock";
type BankState = { status: "loading" } | { status: "error"; message: string } | { status: "ready"; bank: Bank };
type Result = {
  attempt: Attempt;
  answers: Answers;
  questions: Question[];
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

function validPhone(phone: string) {
  return /^1[3-9]\d{9}$/.test(phone);
}

function maskPhone(phone: string) {
  return phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2");
}

function ResultScreen({ result, onAgain }: { result: Result; onAgain: () => void }) {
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

  const note =
    attempt.score >= 84 ? "超过合格参考线" : attempt.score >= 60 ? "接近合格线，重点补错题" : "距离合格线还有距离";

  return (
    <main id="main" className="quiz-page finish">
      <div className="frame">
        <div className="finish-hero">
          <span className="trophy"><Trophy /></span>
          <h1>答题完成</h1>
          <p>{attempt.name}，你已完成 {attempt.total} 道题</p>
        </div>

        <section className="rank-card tax-stamp-card">
          <div className={`tax-stamp ${attempt.score >= 84 ? "is-good" : attempt.score >= 60 ? "is-mid" : "is-low"}`}>
            <span className="tax-stamp-score">{attempt.score}</span>
            <span className="tax-stamp-unit">分</span>
          </div>
          <div className="tax-stamp-note">
            <b>{note}</b>
            <span className="tax-stamp-scope">{attempt.scope}</span>
          </div>
        </section>

        <div className="stat-grid">
          <div><span>答对题数</span><b className="good">{attempt.correct} / {attempt.total}</b></div>
          <div><span>答错题数</span><b className="bad">{attempt.wrong} 道</b></div>
          <div><span>未答</span><b>{attempt.unanswered} 道</b></div>
          <div><span>用时</span><b className="net">{formatMinutes(attempt.durationSeconds)}</b></div>
        </div>

        <p className="formula">
          正确率 {percent(attempt.correct, attempt.total)}% · 真实考试每科 140 分、84 分合格，本站按百分比折算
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
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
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
  const submitRef = useRef<(elapsed: number) => void>(() => {});
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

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
    const name = readLocal().prefs.name;
    if (name) setName(name);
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

  function start(event: FormEvent) {
    event.preventDefault();
    if (state.status !== "ready") return;
    if (!name.trim()) {
      setError("请填写姓名");
      nameRef.current?.focus();
      return;
    }
    if (!validPhone(phone)) {
      setError("请输入有效的 11 位手机号");
      phoneRef.current?.focus();
      return;
    }

    updateLocal((data) => {
      data.prefs.name = name.trim().slice(0, 20);
    });

    const picked = buildPractice(
      state.bank,
      {
        banks: scope === "all" ? state.bank.banks.map((item) => item.name) : [scope],
        subject: "all",
        chapterNos: [],
        types: ["单选", "多选", "计算", "综合"],
        size: "all",
        shuffle: true,
      },
    );
    const chosen = size === "all" ? picked : picked.slice(0, Math.min(size, picked.length));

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
      const questions = questionsRef.current;
      const answers = answersRef.current;
      const graded = grade(questions, answers, elapsed);
      const attempt: Attempt = {
        id: crypto.randomUUID(),
        mode,
        name: name.trim() || "匿名考生",
        subject: scope === "all" ? "两套题库" : scope,
        scope: `${scope === "all" ? "两套题库" : scope} · ${questions.length} 题`,
        total: graded.total,
        correct: graded.correct,
        wrong: graded.wrong,
        unanswered: graded.unanswered,
        score: graded.score,
        durationSeconds: Math.round(elapsed),
        submittedAt: new Date().toISOString(),
        byType: graded.byType,
      };
      saveAttempt(attempt);
      setResult({ attempt, answers, questions });
      setScreen("result");
    },
    [mode, name, scope],
  );
  submitRef.current = submit;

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

  function next() {
    if (mode === "practice" && !answered) return;
    if (index === questions.length - 1) {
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
  const correctNow = current ? isCorrect(current, showsValue()) : false;

  function showsValue() {
    return current ? answers[current.id] ?? [] : [];
  }

  if (state.status === "loading") {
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
          <form className="txq-form" onSubmit={start}>
            <header className="txq-brand">
              <span className="txq-mark" aria-hidden="true">税</span>
              <div className="txq-brand-text">
                <h1>{TITLE}</h1>
                <p>2026 版 · 两套题库 · {state.bank.total} 道客观题</p>
              </div>
            </header>

            <section className="txq-card">
              <div className="txq-fields">
                <label className="txq-field">
                  <span>姓名</span>
                  <input
                    ref={nameRef}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    name="name"
                    placeholder="填写姓名"
                    autoComplete="name"
                    maxLength={20}
                    aria-invalid={error === "请填写姓名"}
                  />
                </label>
                <label className="txq-field">
                  <span>手机号</span>
                  <input
                    ref={phoneRef}
                    value={phone}
                    onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 11))}
                    type="tel"
                    name="phone"
                    inputMode="numeric"
                    maxLength={11}
                    placeholder="11 位手机号"
                    autoComplete="tel"
                    spellCheck={false}
                    aria-invalid={error.startsWith("请输入有效")}
                  />
                </label>
              </div>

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
                    onClick={() => setMode("practice")}
                  >
                    <b>练习</b>
                    <i>答完即看解析</i>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={mode === "mock"}
                    className="txq-seg-item"
                    onClick={() => setMode("mock")}
                  >
                    <b>模拟考</b>
                    <i>交卷后统一判分</i>
                  </button>
                </div>
              </div>

              <div className="txq-group">
                <div className="txq-group-head">
                  <h2>本次题量</h2>
                  <span>不限时</span>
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
              <button className="txq-cta" type="submit">开始答题</button>
              <p className="txq-foot">按自己的节奏答 · 答完自动记录成绩与用时</p>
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
                {isMulti(current) && current.type !== "多选" ? " · 不定项" : ""}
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
                  const revealThis = mode === "practice" && revealed;
                  const isAnswer = current.answer.includes(letter);
                  const state = revealThis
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
                      className={`option ${state}`}
                      onClick={() => toggle(letter)}
                      disabled={mode === "practice" && revealed}
                      aria-pressed={picked}
                    >
                      <span>
                        {isMulti(current) ? `${letter} ${option}` : `${letter} ${option}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              {mode === "practice" && isMulti(current) && !revealed && (
                <div className="blank-actions">
                  <button className="primary" type="button" onClick={confirmDraft} disabled={draft.length === 0}>
                    确定答案
                  </button>
                </div>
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

                      <button className="primary" type="button" onClick={next} disabled={mode === "practice" && !revealed}>
                {index === questions.length - 1 ? "交卷" : "下一题"}
              </button>
            </section>
          </div>
        </main>
      )}

      {screen === "result" && result && (
        <ResultScreen
          result={result}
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
