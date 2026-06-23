"use client";

import { useEffect, useRef, useState } from "react";
import type { FocusSession } from "@/lib/types";

const DAILY_GOAL = 240; // minutes — 4 hours of deep work is a real day

export default function Focus({ initial }: { initial: FocusSession[] }) {
  const [sessions, setSessions] = useState<FocusSession[]>(initial);
  const [label, setLabel] = useState("");
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      tick.current = setInterval(() => setSeconds((s) => s + 1), 1000);
    } else if (tick.current) {
      clearInterval(tick.current);
    }
    return () => {
      if (tick.current) clearInterval(tick.current);
    };
  }, [running]);

  const totalMin = sessions.reduce((a, s) => a + s.minutes, 0);
  const pct = Math.min(totalMin / DAILY_GOAL, 1);

  function fmt(s: number) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  }

  async function stopAndLog() {
    setRunning(false);
    const minutes = Math.max(1, Math.round(seconds / 60));
    const res = await fetch("/api/focus", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ label: label.trim() || "Focus", minutes }),
    });
    if (res.ok) {
      const created = await res.json();
      setSessions((prev) => [created, ...prev]);
    }
    setSeconds(0);
    setLabel("");
  }

  return (
    <section style={panel}>
      <header style={panelHead}>
        <h2 style={panelTitle}>Focus</h2>
        <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>
          {totalMin}/{DAILY_GOAL} min
        </span>
      </header>

      {/* daily progress bar */}
      <div style={barTrack}>
        <div
          style={{
            ...barFill,
            width: `${pct * 100}%`,
            background: pct >= 1 ? "var(--green)" : "var(--accent)",
          }}
        />
      </div>

      <div style={timerWrap}>
        <div className="mono" style={timerDisplay}>
          {fmt(seconds)}
        </div>
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Working on…"
          style={input}
        />
        {!running ? (
          <button onClick={() => setRunning(true)} style={startBtn}>
            Start
          </button>
        ) : (
          <button onClick={stopAndLog} style={stopBtn}>
            Stop &amp; log
          </button>
        )}
      </div>

      <ul style={{ listStyle: "none", margin: "8px 0 0", padding: 0 }}>
        {sessions.length === 0 && (
          <li style={empty}>No focus logged today. Start the clock.</li>
        )}
        {sessions.map((s) => (
          <li key={s.id} style={row}>
            <span style={{ flex: 1, fontSize: 14 }}>{s.label}</span>
            <span className="mono" style={{ fontSize: 13, color: "var(--accent)" }}>
              {s.minutes}m
            </span>
            <span className="mono" style={{ fontSize: 11, color: "var(--muted)" }}>
              {new Date(s.created_at).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const panel: React.CSSProperties = {
  background: "var(--panel)",
  border: "1px solid var(--border)",
  borderRadius: 10,
  padding: 18,
};
const panelHead: React.CSSProperties = {
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  marginBottom: 14,
};
const panelTitle: React.CSSProperties = {
  margin: 0,
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: 1.5,
  textTransform: "uppercase",
};
const barTrack: React.CSSProperties = {
  height: 6,
  background: "var(--panel-2)",
  borderRadius: 3,
  overflow: "hidden",
  marginBottom: 16,
};
const barFill: React.CSSProperties = {
  height: "100%",
  borderRadius: 3,
  transition: "width .4s ease",
};
const timerWrap: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  marginBottom: 14,
};
const timerDisplay: React.CSSProperties = {
  fontSize: 22,
  fontWeight: 600,
  color: "var(--ink)",
  minWidth: 74,
};
const input: React.CSSProperties = {
  flex: 1,
  background: "var(--panel-2)",
  border: "1px solid var(--border)",
  borderRadius: 6,
  color: "var(--ink)",
  padding: "8px 10px",
  fontSize: 14,
};
const startBtn: React.CSSProperties = {
  background: "var(--accent)",
  color: "#0e1116",
  border: "none",
  borderRadius: 6,
  padding: "8px 14px",
  fontWeight: 600,
  cursor: "pointer",
  fontSize: 14,
};
const stopBtn: React.CSSProperties = {
  background: "var(--red)",
  color: "#0e1116",
  border: "none",
  borderRadius: 6,
  padding: "8px 14px",
  fontWeight: 600,
  cursor: "pointer",
  fontSize: 14,
};
const row: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: "8px 0",
  borderBottom: "1px solid var(--border)",
};
const empty: React.CSSProperties = {
  color: "var(--muted)",
  fontSize: 13,
  padding: "12px 0",
};
