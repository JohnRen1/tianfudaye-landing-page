"use client";

import { useEffect, useState } from "react";
import type { ReviewItem } from "@/lib/daily-quiz/explain";
import type { PublicQuestion, PublicQuiz } from "@/lib/daily-quiz/store";
import { formatClock } from "@/lib/daily-quiz/types";
import "../folk-quiz/folk-quiz.css";
import "./daily-quiz.css";

type Screen = "loading" | "empty" | "ready" | "quiz" | "done";
type AnswerValue = number | string;

function todayLabel() {
  const options = { timeZone: "Asia/Shanghai" } as const;
  const date = new Intl.DateTimeFormat("zh-CN", { ...options, month: "long", day: "numeric" }).format(new Date());
  const weekday = new Intl.DateTimeFormat("zh-CN", { ...options, weekday: "short" }).format(new Date());
  return `${date} ${weekday}`;
}

type SubmitResponse = {
  ok: boolean;
  message?: string;
  score?: number;
  total?: number;
  passed?: boolean;
  passCount?: number;
  review?: ReviewItem[];
  already?: boolean;
  closed?: boolean;
  durationSeconds?: number;
};

export function DailyQuizApp({
  initialQuiz = null,
  initialMessage = "",
}: {
  initialQuiz?: PublicQuiz | null;
  initialMessage?: string;
}) {
  const [screen, setScreen] = useState<Screen>(initialQuiz ? "ready" : "empty");
  const [quiz, setQuiz] = useState<PublicQuiz | null>(initialQuiz);
  const [note, setNote] = useState(initialMessage || (initialQuiz ? "" : "今天没有需要完成的学习"));
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);
  const [values, setValues] = useState<Record<string, AnswerValue>>({});
  const [draft, setDraft] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [startedAt, setStartedAt] = useState(0);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ score: number; total: number; passed: boolean } | null>(null);
  const [review, setReview] = useState<ReviewItem[]>([]);
  const [closed, setClosed] = useState(false);

  async function reload() {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    setScreen("loading");
    try {
      const response = await fetch("/api/daily-quiz/today", { signal: controller.signal });
      const payload = (await response.json()) as { ok: boolean; quiz?: PublicQuiz | null; message?: string };
      if (!payload.ok) {
        setNote(payload.message ?? "题目读取失败");
        setScreen("empty");
        return;
      }
      if (!payload.quiz) {
        setNote("今天没有需要完成的学习");
        setScreen("empty");
        return;
      }
      setQuiz(payload.quiz);
      setNote("");
      setScreen("ready");
    } catch {
      setNote("网络异常，请稍后再试");
      setScreen("empty");
    } finally {
      window.clearTimeout(timer);
    }
  }

  useEffect(() => {
    if (screen !== "quiz") return;
    const timer = window.setInterval(() => {
      setSeconds(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [screen, startedAt]);

  const questions = quiz?.questions ?? [];
  const current: PublicQuestion | undefined = questions[index];
  const answered = current ? values[current.id] !== undefined : false;

  async function start() {
    if (!quiz || busy) return;
    if (!name.trim() || password.length < 4) {
      setError("请填写账号和密码");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/daily-quiz/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: name.trim(), password }),
      });
      const payload = (await response.json()) as SubmitResponse;
      if (!payload.ok) {
        setError(payload.message ?? "账号或密码不正确");
        return;
      }
      if (payload.already) {
        setClosed(true);
        setResult(typeof payload.score === "number" ? {
          score: payload.score,
          total: payload.total ?? quiz.questions.length,
          passed: Boolean(payload.passed),
        } : null);
        setReview(payload.review ?? []);
        setSeconds(payload.durationSeconds ?? 0);
        setScreen("done");
        return;
      }
      setValues({});
      setDraft("");
      setIndex(0);
      setSeconds(0);
      setStartedAt(Date.now());
      setScreen("quiz");
    } catch {
      setError("网络异常，请稍后再试");
    } finally {
      setBusy(false);
    }
  }

  function pick(value: AnswerValue) {
    if (!current) return;
    setValues((prev) => ({ ...prev, [current.id]: value }));
    setDraft("");
  }

  function next() {
    if (!current) return;
    if (!answered && current.kind === "blank" && !draft.trim()) return;
    if (index === questions.length - 1) {
      void submit();
      return;
    }
    setIndex((value) => value + 1);
    setDraft("");
  }

  async function submit() {
    if (!quiz || busy) return;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/daily-quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: name.trim(),
          password,
          durationSeconds: Math.max(0, Math.round((Date.now() - startedAt) / 1000)),
          answers: questions.map((question) => ({
            questionId: question.id,
            value: values[question.id] ?? (question.kind === "blank" ? "" : -1),
          })),
        }),
      });
      const payload = (await response.json()) as SubmitResponse;
      if (!payload.ok) {
        if (payload.already || payload.closed) {
          setClosed(true);
          setResult(typeof payload.score === "number" ? {
            score: payload.score,
            total: payload.total ?? quiz.questions.length,
            passed: Boolean(payload.passed),
          } : null);
          setReview(payload.review ?? []);
          setSeconds(payload.durationSeconds ?? 0);
          setScreen("done");
          return;
        }
        setError(payload.message ?? "交卷失败");
        setBusy(false);
        return;
      }
      setResult({
        score: payload.score ?? 0,
        total: payload.total ?? questions.length,
        passed: Boolean(payload.passed),
      });
      setClosed(true);
      setReview(payload.review ?? []);
      setScreen("done");
    } catch {
      setError("网络异常，请稍后再试");
    } finally {
      setBusy(false);
    }
  }

  if (screen === "loading") {
    return (
      <div className="folk-quiz">
        <main className="login-page daily-gate">
          <section className="daily-panel">
            <p className="daily-kicker">每日一练</p>
            <h1>正在读取今日题目</h1>
          </section>
        </main>
      </div>
    );
  }

  if (screen === "empty") {
    return (
      <div className="folk-quiz">
        <main className="login-page daily-gate">
          <section className="daily-panel">
            <p className="daily-kicker">每日一练</p>
            <p className="daily-date">{todayLabel()}</p>
            <h1>{note}</h1>
            <p className="daily-aside">开放的学习会在当天出现在这里。</p>
            <button type="button" onClick={() => void reload()}>重新读取</button>
          </section>
        </main>
      </div>
    );
  }

  if (screen === "ready" && quiz) {
    return (
      <div className="folk-quiz">
        <main className="login-page daily-gate">
          <form
            className="login daily-panel"
            onSubmit={(event) => {
              event.preventDefault();
              start();
            }}
          >
            <p className="daily-kicker">每日一练</p>
            <p className="daily-date">{todayLabel()}</p>
            <h1>{quiz.title}</h1>
            {quiz.content && <p className="notice daily-content">{quiz.content}</p>}
            <p className="daily-meta">本日共 {quiz.questions.length} 题</p>
            <label>
              <span className="visually-hidden">账号</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="账号"
                autoComplete="username"
                maxLength={100}
              />
            </label>
            <label>
              <span className="visually-hidden">密码</span>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="密码"
                type="password"
                autoComplete="current-password"
                maxLength={256}
              />
            </label>
            {error && <p className="error" role="alert">{error}</p>}
            <button className="primary" type="submit" disabled={busy}>开始答题</button>
            <p className="once">使用数据中台的账号和密码。同一天只能交卷一次。</p>
          </form>
        </main>
      </div>
    );
  }

  if (screen === "quiz" && quiz && current && !closed) {
    return (
      <div className="folk-quiz">
        <main className="quiz-page">
          <div className="frame">
            <header className="top">
              <button
                className="back"
                type="button"
                onClick={() => {
                  if (!window.confirm("离开后本次作答不会保存。")) return;
                  setScreen("ready");
                }}
                aria-label="返回"
              >
                ←
              </button>
              <h1>{quiz.title}</h1>
              <span />
            </header>
            <div className="status">
              <span>已用 {formatClock(seconds)}</span>
              <span>
                {index + 1}/{questions.length}
              </span>
            </div>
            <section className="sheet">
              <p className="kind">
                {current.kind === "choice" ? "单选" : current.kind === "judge" ? "判断" : "填空"}
              </p>
              <h2>{current.text}</h2>

              {current.kind === "blank" ? (
                <label className="blank">
                  <span className="visually-hidden">答案</span>
                  <input
                    value={draft}
                    onChange={(event) => {
                      setDraft(event.target.value);
                      setValues((prev) => ({ ...prev, [current.id]: event.target.value }));
                    }}
                    placeholder="填写答案"
                    maxLength={80}
                  />
                </label>
              ) : (
                <div className="options">
                  {(current.options ?? []).map((option, optionIndex) => (
                    <button
                      key={`${current.id}-${optionIndex}`}
                      type="button"
                      className={`option ${values[current.id] === optionIndex ? "selected" : ""}`}
                      onClick={() => pick(optionIndex)}
                      aria-pressed={values[current.id] === optionIndex}
                    >
                      <span>
                        {current.kind === "judge"
                          ? option
                          : `${String.fromCharCode(65 + optionIndex)} ${option}`}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {error && <p className="error" role="alert">{error}</p>}

              <button
                className="primary"
                type="button"
                onClick={next}
                disabled={busy || (current.kind === "blank" ? !draft.trim() : !answered)}
              >
                {index === questions.length - 1 ? (busy ? "交卷中…" : "交卷") : "下一题"}
              </button>
            </section>
          </div>
        </main>
      </div>
    );
  }

  if (screen === "done" && quiz && (result || closed)) {
    return (
      <div className="folk-quiz">
        <main className="quiz-page finish daily-finish">
          <div className="frame">
            <div className="finish-hero">
              <h1>{result ? (result.passed ? "通过" : "未通过") : "已交卷"}</h1>
              <p>
                {result ? `${name}，本日共 ${result.total} 题，答对 ${result.score} 题` : `${name}，这次学习已经交过卷`}
              </p>
            </div>
            {result && <div className="stat-grid">
              <div>
                <span>答对</span>
                <b className="good">
                  {result.score} / {result.total}
                </b>
              </div>
              <div>
                <span>答错</span>
                <b className="bad">{result.total - result.score}</b>
              </div>
              <div>
                <span>用时</span>
                <b className="net">{formatClock(seconds)}</b>
              </div>
            </div>}
            {review.length > 0 && <section className="daily-review">
              <h2>解析</h2>
              {review.map((item, itemIndex) => <article key={item.id}>
                <b>{itemIndex + 1}. {item.text}</b>
                {item.options.length > 0 ? <ol>
                  {item.options.map((option) => <li key={option.text} className={option.correct ? "is-correct" : option.chosen ? "is-wrong" : undefined}>
                    <span>{option.text}</span>
                    {option.note && <small>{option.note}</small>}
                  </li>)}
                </ol> : <ol>
                  <li><span>你的答案：{item.given || "未填写"}</span></li>
                  <li className="is-correct"><span>参考答案：{item.answerText}</span></li>
                </ol>}
                {item.extra && <p>解析：{item.extra}</p>}
              </article>)}
            </section>}
            <p className="formula">交卷后不能再答。明天会有新的题目。</p>
          </div>
        </main>
      </div>
    );
  }

  return null;
}
