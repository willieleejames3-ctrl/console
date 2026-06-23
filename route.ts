"use client";

import { useState } from "react";
import type { Habit } from "@/lib/types";

function StreakRing({ streak, done }: { streak: number; done: boolean }) {
  // Ring fills over a 7-day cadence; full ring = a week+ chain.
  const pct = Math.min(streak % 7 === 0 && streak > 0 ? 7 : streak % 7, 7) / 7;
  const r = 16;
  const c = 2 * Math.PI * r;
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" style={{ flexShrink: 0 }}>
      <circle cx="20" cy="20" r={r} fill="none" stroke="var(--border)" strokeWidth="3" />
      <circle
        cx="20"
        cy="20"
        r={r}
        fill="none"
        stroke={done ? "var(--green)" : "var(--accent)"}
        strokeWidth="3"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - pct)}
        strokeLinecap="round"
        transform="rotate(-90 20 20)"
        style={{ transition: "stroke-dashoffset .4s ease" }}
      />
      <text
        x="20"
        y="24"
        textAnchor="middle"
        className="mono"
        fontSize="12"
        fill="var(--ink)"
      >
        {streak}
      </text>
    </svg>
  );
}

export default function Habits({ initial }: { initial: Habit[] }) {
  const [habits, setHabits] = useState<Habit[]>(initial);
  const [name, setName] = useState("");

  async function add() {
    if (!name.trim()) return;
    const res = await fetch("/api/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (res.ok) {
      const created = await res.json();
      setHabits((prev) => [...prev, created]);
      setName("");
    }
  }

  async function toggle(h: Habit) {
    const res = await fetch(`/api/habits/${h.id}/toggle`, { method: "POST" });
    if (res.ok) {
      const updated = await res.json();
      setHabits((prev) => prev.map((x) => (x.id === h.id ? updated : x)));
    }
  }

  async function remove(h: Habit) {
    setHabits((prev) => prev.filter((x) => x.id !== h.id));
    await fetch(`/api/habits/${h.id}`, { method: "DELETE" });
  }

  const doneToday = habits.filter((h) => h.done_today).length;

  return (
    <section style={panel}>
      <header style={panelHead}>
        <h2 style={panelTitle}>Habits</h2>
        <span className="mono" style={{ color: "var(--muted)", fontSize: 12 }}>
          {doneToday}/{habits.length} today
        </span>
      </header>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="New habit to build"
          style={input}
        />
        <button onClick={add} style={addBtn}>
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {habits.length === 0 && (
          <li style={empty}>No habits yet. Pick one. Just one.</li>
        )}
        {habits.map((h) => (
          <li key={h.id} style={row}>
            <StreakRing streak={h.streak} done={h.done_today} />
            <span style={{ flex: 1, fontSize: 14 }}>{h.name}</span>
            <button
              onClick={() => toggle(h)}
              style={{
                ...toggleBtn,
                background: h.done_today ? "var(--green)" : "transparent",
                color: h.done_today ? "#0e1116" : "var(--muted)",
                borderColor: h.done_today ? "var(--green)" : "var(--border)",
              }}
            >
              {h.done_today ? "Done" : "Mark"}
            </button>
            <button onClick={() => remove(h)} aria-label="delete" style={del}>
              ✕
            </button>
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
const input: React.CSSProperties = {
  flex: 1,
  background: "var(--panel-2)",
  border: "1px solid var(--border)",
  borderRadius: 6,
  color: "var(--ink)",
  padding: "8px 10px",
  fontSize: 14,
};
const addBtn: React.CSSProperties = {
  background: "var(--accent)",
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
  gap: 12,
  padding: "10px 0",
  borderBottom: "1px solid var(--border)",
};
const toggleBtn: React.CSSProperties = {
  border: "1px solid",
  borderRadius: 6,
  padding: "5px 12px",
  fontSize: 12,
  cursor: "pointer",
  fontWeight: 600,
};
const del: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "var(--muted)",
  cursor: "pointer",
  fontSize: 12,
};
const empty: React.CSSProperties = {
  color: "var(--muted)",
  fontSize: 13,
  padding: "12px 0",
};
