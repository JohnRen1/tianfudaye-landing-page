"use client";

import { FormEvent, useCallback, useEffect, useMemo, useState } from "react";
import { PASS_SCORE, type Attempt } from "@/lib/tax-quiz/types";
import { formatDateTime, formatMinutes, maskPhone, percent, shanghaiDateKey } from "@/lib/tax-quiz/logic";
import "../folk-quiz/folk-quiz.css";
import "./tax-quiz.css";

type LedgerStatus = "loading" | "unauthorized" | "ready" | "error";

export function TaxLedger() {
  const [status, setStatus] = useState<LedgerStatus>("loading");
  const [rows, setRows] = useState<Attempt[]>([]);
  const [errorMessage, setErrorMessage] = useState("");
  const [passwordConfigured, setPasswordConfigured] = useState(true);
  const [adminUsername, setAdminUsername] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState("");

  const [mode, setMode] = useState<"all" | "practice" | "mock">("all");
  const [onlyToday, setOnlyToday] = useState(false);
  const [query, setQuery] = useState("");

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/tax-quiz/ledger", { cache: "no-store" });
      const payload = (await response.json()) as {
        ok: boolean;
        unauthorized?: boolean;
        passwordConfigured?: boolean;
        attempts?: Attempt[];
        message?: string;
      };
      if (response.status === 401 || payload.unauthorized) {
        setPasswordConfigured(payload.passwordConfigured !== false);
        setStatus("unauthorized");
        return;
      }
      if (!response.ok || !payload.ok) {
        setErrorMessage(payload.message ?? "读取台账失败");
        setStatus("error");
        return;
      }
      setRows(payload.attempts ?? []);
      setErrorMessage("");
      setStatus("ready");
    } catch {
      setErrorMessage("网络异常，读取台账失败");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleLogin(event: FormEvent) {
    event.preventDefault();
    if (authBusy) return;
    if (!adminPassword.trim()) {
      setAuthError("请输入台账管理口令或管理员密码");
      return;
    }
    setAuthBusy(true);
    setAuthError("");
    try {
      const response = await fetch("/api/tax-quiz/ledger/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: adminUsername.trim(),
          password: adminPassword,
        }),
      });
      const payload = (await response.json()) as { ok: boolean; message?: string };
      if (!response.ok || !payload.ok) {
        setAuthError(payload.message ?? "鉴权失败");
        return;
      }
      setAdminPassword("");
      setStatus("loading");
      await load();
    } catch {
      setAuthError("网络异常，请稍后重试");
    } finally {
      setAuthBusy(false);
    }
  }

  async function handleLogout() {
    try {
      await fetch("/api/tax-quiz/ledger/auth", { method: "DELETE" });
    } catch {
      // ignore
    }
    setRows([]);
    setStatus("unauthorized");
  }

  const todayKey = shanghaiDateKey();

  const shown = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (mode !== "all" && row.mode !== mode) return false;
      if (onlyToday && shanghaiDateKey(row.submittedAt) !== todayKey) return false;
      if (!keyword) return true;
      return (
        row.name.toLowerCase().includes(keyword) ||
        (row.username ?? "").toLowerCase().includes(keyword) ||
        (row.phone ?? "").includes(keyword) ||
        row.scope.toLowerCase().includes(keyword) ||
        row.subject.toLowerCase().includes(keyword)
      );
    });
  }, [mode, onlyToday, query, rows, todayKey]);

  const stats = useMemo(() => {
    if (rows.length === 0) return null;
    const people = new Set(rows.map((row) => row.username || row.name));
    const todayRows = rows.filter((row) => shanghaiDateKey(row.submittedAt) === todayKey);
    const todayPeople = new Set(todayRows.map((row) => row.username || row.name));
    const todayQuestions = todayRows.reduce((sum, row) => sum + row.total, 0);
    return {
      total: rows.length,
      people: people.size,
      todayPeople: todayPeople.size,
      todayQuestions,
      avg: Math.round(rows.reduce((sum, row) => sum + row.score, 0) / rows.length),
      passRate: percent(rows.filter((row) => row.score >= PASS_SCORE).length, rows.length),
    };
  }, [rows, todayKey]);

  function exportCsv() {
    const header = [
      "提交时间",
      "姓名",
      "账号",
      "手机号",
      "模式",
      "范围",
      "得分(百分制)",
      "是否合格(>=60)",
      "答对",
      "答错",
      "未答",
      "总题数",
      "用时(秒)",
    ];
    const lines = shown.map((row) => [
      new Date(row.submittedAt).toLocaleString("zh-CN", { hour12: false }),
      row.name,
      row.username ?? "",
      row.phone ?? "",
      row.mode === "mock" ? "模拟考" : "练习",
      row.scope,
      row.score,
      row.score >= PASS_SCORE ? "合格" : "未合格",
      row.correct,
      row.wrong,
      row.unanswered,
      row.total,
      row.durationSeconds,
    ]);
    const csv = [header, ...lines]
      .map((cols) => cols.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `税务师台账-${todayKey}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (status === "loading") {
    return (
      <div className="folk-quiz">
        <main className="login-page txq-page">
          <p className="notice">正在加载云端台账…</p>
        </main>
      </div>
    );
  }

  if (status === "unauthorized") {
    return (
      <div className="folk-quiz">
        <main className="login-page txq-page">
          <form className="tax-ledger-auth" onSubmit={(event) => void handleLogin(event)}>
            <h1>答题台账管理</h1>
            <p>
              {passwordConfigured
                ? "请输入台账管理口令，或使用管理员白名单账号密码登录查看全员成绩。"
                : "服务端暂未配置 TAX_QUIZ_LEDGER_PASSWORD，可使用管理员白名单账号登录或先配置环境变量。"}
            </p>
            <div className="txq-fields">
              <label className="txq-field">
                <span>管理员账号（使用口令登录可留空）</span>
                <input
                  value={adminUsername}
                  onChange={(event) => setAdminUsername(event.target.value)}
                  placeholder="选填：数据中台管理员账号"
                  autoComplete="username"
                  maxLength={100}
                />
              </label>
              <label className="txq-field">
                <span>管理口令 / 密码</span>
                <input
                  value={adminPassword}
                  onChange={(event) => setAdminPassword(event.target.value)}
                  type="password"
                  placeholder="输入台账口令或管理员密码"
                  autoComplete="current-password"
                  maxLength={256}
                />
              </label>
            </div>
            {authError && <p className="error" role="alert">{authError}</p>}
            <button className="txq-cta" type="submit" disabled={authBusy}>
              {authBusy ? "验证中…" : "进入台账"}
            </button>
          </form>
        </main>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="folk-quiz">
        <main className="login-page txq-page">
          <div className="tax-ledger-auth">
            <h1>台账读取失败</h1>
            <p className="error" role="alert">{errorMessage}</p>
            <button className="txq-cta" type="button" onClick={() => void load()}>重试</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="folk-quiz">
      <main className="ledger">
        <header className="ledger-head">
          <div>
            <h1>答题台账</h1>
            <p>
              {rows.length === 0 ? "还没有作答记录" : `共 ${shown.length} 条`}
              <span> · 云端 Supabase 实时同步 · 60 分合格</span>
            </p>
          </div>
          <div className="tax-ledger-tools" style={{ marginBottom: 0 }}>
            <button type="button" className="secondary" onClick={() => void load()}>刷新</button>
            <button type="button" className="secondary" onClick={() => void handleLogout()}>退出</button>
          </div>
        </header>

        {stats && (
          <div className="tax-ledger-stats">
            <div><span>今日参与 / 题量</span><b>{stats.todayPeople} 人 · {stats.todayQuestions} 题</b></div>
            <div><span>累计提交</span><b>{stats.total}</b></div>
            <div><span>累计人数</span><b>{stats.people}</b></div>
            <div><span>平均分</span><b>{stats.avg}</b></div>
            <div><span>≥{PASS_SCORE} 合格率</span><b>{stats.passRate}%</b></div>
          </div>
        )}

        <div className="tax-ledger-tools">
          <div className="tax-review-tabs">
            <button type="button" className={mode === "all" ? "is-on" : ""} onClick={() => setMode("all")}>全部</button>
            <button type="button" className={mode === "practice" ? "is-on" : ""} onClick={() => setMode("practice")}>练习</button>
            <button type="button" className={mode === "mock" ? "is-on" : ""} onClick={() => setMode("mock")}>模拟考</button>
          </div>
          <button
            type="button"
            className="tax-chip"
            aria-pressed={onlyToday}
            onClick={() => setOnlyToday((value) => !value)}
          >
            只看今日
          </button>
          <input
            className="tax-ledger-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜姓名、账号、手机号或范围"
            aria-label="搜索姓名、账号、手机号或作答范围"
          />
          <button type="button" className="secondary" onClick={exportCsv} disabled={shown.length === 0}>
            导出 CSV
          </button>
          <a className="primary tax-ledger-link" href="/tax-quiz">去答题</a>
        </div>

        {shown.length === 0 ? (
          <p className="empty">没有匹配的记录</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>提交时间</th>
                  <th>学员</th>
                  <th>手机号</th>
                  <th>模式</th>
                  <th>范围</th>
                  <th>得分</th>
                  <th>对 / 错</th>
                  <th>用时</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((row) => (
                  <tr key={row.id}>
                    <td>{formatDateTime(row.submittedAt)}</td>
                    <td>
                      {row.name}
                      {row.username && <small>{row.username}</small>}
                    </td>
                    <td>{row.phone ? maskPhone(row.phone) : "—"}</td>
                    <td>{row.mode === "mock" ? "模拟考" : "练习"}</td>
                    <td>{row.scope}</td>
                    <td className={row.score >= PASS_SCORE ? "tax-good" : "tax-bad"}>{row.score}</td>
                    <td>{row.correct} / {row.wrong + row.unanswered}</td>
                    <td>{formatMinutes(row.durationSeconds)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
