"use client";

import { useEffect, useRef, useState } from "react";

// A simplified replay of one rls run against its deliberately vulnerable fixture app.
// Tables and hole types match fixtures/vuln-app/EXPECTED.md in the rls repo.
const LINES = [
  { t: "cmd", text: "rls verify fixtures/vuln-app" },
  { t: "dim", text: "sandbox  local supabase, users A and B, 5 tables" },
  { t: "head", text: "red probes" },
  { t: "fail", k: "LEAK", text: "notes            anon reads and writes all" },
  { t: "fail", k: "LEAK", text: "support_tickets  A reads B (using true)" },
  { t: "fail", k: "LEAK", text: "orders           A reads B (uid not null)" },
  { t: "ok", k: "OK", text: "documents        scoped to owner_id" },
  { t: "ok", k: "OK", text: "plans            public by design, left alone" },
  { t: "head", text: "patch and gate" },
  { t: "dim", text: "3 owner-scoped policies, all pass the SQL gate" },
  { t: "head", text: "green probes" },
  { t: "pass", k: "PASS", text: "exploit replayed on 3 tables, all denied" },
  { t: "pass", k: "PASS", text: "owners keep read and update on their own rows" },
  { t: "pass", k: "PASS", text: "pgTAP regression tests" },
  { t: "pr", text: "draft PR opened: migration, pgTAP test, RLS_REPORT.md" },
];

function Line({ line }) {
  if (line.t === "cmd")
    return (
      <div className="tl tl-cmd">
        <span className="tl-prompt" aria-hidden="true">$</span> {line.text}
      </div>
    );
  if (line.t === "head") return <div className="tl tl-head">{line.text}</div>;
  if (line.t === "dim") return <div className="tl tl-dim">{line.text}</div>;
  if (line.t === "pr") return <div className="tl tl-pr">{line.text}</div>;
  return (
    <div className={`tl tl-${line.t}`}>
      <span className="tl-k">{line.k}</span>
      <span>{line.text}</span>
    </div>
  );
}

export default function RunReplay() {
  const [shown, setShown] = useState(1);
  const [run, setRun] = useState(0);
  const timer = useRef(null);

  const box = useRef(null);
  const [seen, setSeen] = useState(false);

  // only start once the terminal is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(LINES.length);
      return;
    }
    setShown(1);
    let i = 1;
    const step = () => {
      i += 1;
      setShown(i);
      if (i < LINES.length) {
        const next = LINES[i];
        timer.current = setTimeout(step, next.t === "head" ? 520 : next.t === "pr" ? 700 : 260);
      }
    };
    timer.current = setTimeout(step, 650);
    return () => clearTimeout(timer.current);
  }, [run, seen]);

  const done = shown >= LINES.length;

  return (
    <figure ref={box} className="term" aria-label="Replay of an rls run against its deliberately vulnerable test app">
      <div className="term-bar">
        <span className="term-title">~/rls  verify --fixture vuln-app</span>
        <button
          type="button"
          className="term-btn"
          onClick={() => setRun((r) => r + 1)}
          disabled={!done}
        >
          {done ? "Replay" : "Running"}
        </button>
      </div>
      <div className="term-body" aria-live="off">
        {LINES.slice(0, shown).map((line, i) => (
          <Line key={`${run}-${i}`} line={line} />
        ))}
        {!done && <span className="term-caret" aria-hidden="true" />}
      </div>
      <figcaption className="term-cap">
        Simplified replay. The fixture is a deliberately vulnerable app whose expected findings are fixed in advance, so every run is checked against ground truth.
      </figcaption>
    </figure>
  );
}
