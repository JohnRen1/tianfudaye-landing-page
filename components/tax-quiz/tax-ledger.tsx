"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Attempt } from "@/lib/tax-quiz/types";
import { formatDateTime, formatMinutes, readLocal, percent } from "@/lib/tax-quiz/logic";
import "../folk-quiz/folk-quiz.css";
import "./tax-quiz.css";

const PASS_LINE = 84;

export function TaxLedger() {
  const [rows, setRows] = useState<Attempt[]>([]);
  const [mode, setMode] = useState<"all" | "practice" | "mock">("all");
  const [query, setQuery] = useState("");

  const load = useCallback(() => {
    setRows(readLocal().attempts);
  }, []);

  useEffect(() => {
    load();
    const sync = () => load();
    window.addEventListener("focus", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("focus", sync);
      window.removeEventListener("storage", sync);
    };
  }, [load]);

  const shown = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (mode !== "all" && row.mode !== mode) return false;
      if (!keyword) return true;
      return (
        row.name.toLowerCase().includes(keyword) ||
        row.scope.toLowerCase().includes(keyword) ||
        row.subject.toLowerCase().includes(keyword)
      );
    });
  }, [mode, query, rows]);

  const stats = useMemo(() => {
    if (rows.length === 0) return null;
    const names = new Set(rows.map((row) => row.name));
    return {
      total: rows.length,
      names: names.size,
      avg: Math.round(rows.reduce((sum, row) => sum + row.score, 0) / rows.length),
      best: Math.max(...rows.map((row) => row.score)),
      passRate: percent(rows.filter((row) => row.score >= PASS_LINE).length, rows.length),
    };
  }, [rows]);

  function exportCsv() {
    const header = ["提交时间", "署名", "模式", "范围", "得分", "答对", "答错", "未答", "总题数", "用时(秒)"];
    const lines = shown.map((row) => [
      new Date(row.submittedAt).toLocaleString("zh-CN", { hour12: false }),
      row.name,
      row.mode === "mock" ? "模拟考" : "练习",
      row.scope,
      row.score,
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
    link.download = `税务师台账-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="folk-quiz">
      <main className="ledger">
        <header className="ledger-head">
          <h1>答题台账</h1>
          <p>
            {rows.length === 0 ? "还没有作答记录" : `共 ${shown.length} 条`}
            <span> · 数据存储在本机浏览器</span>
          </p>
        </header>

        {stats && (
          <div className="tax-ledger-stats">
            <div><span>提交次数</span><b>{stats.total}</b></div>
            <div><span>参与人数</span><b>{stats.names}</b></div>
            <div><span>平均分</span><b>{stats.avg}</b></div>
            <div><span>最高分</span><b>{stats.best}</b></div>
            <div><span>≥84 占比</span><b>{stats.passRate}%</b></div>
          </div>
        )}

        <div className="tax-ledger-tools">
          <div className="tax-review-tabs">
            <button type="button" className={mode === "all" ? "is-on" : ""} onClick={() => setMode("all")}>全部</button>
            <button type="button" className={mode === "practice" ? "is-on" : ""} onClick={() => setMode("practice")}>练习</button>
            <button type="button" className={mode === "mock" ? "is-on" : ""} onClick={() => setMode("mock")}>模拟考</button>
          </div>
          <input
            className="tax-ledger-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="搜署名或范围"
            aria-label="搜索署名或作答范围"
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
                  <th>署名</th>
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
                    <td>{row.name}</td>
                    <td>{row.mode === "mock" ? "模拟考" : "练习"}</td>
                    <td>{row.scope}</td>
                    <td className={row.score >= PASS_LINE ? "tax-good" : row.score >= 60 ? "" : "tax-bad"}>{row.score}</td>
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
