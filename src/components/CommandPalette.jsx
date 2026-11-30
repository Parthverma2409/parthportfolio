"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { cases, person } from "@/data/site";

const base = [
  { label: "Results", hint: "section", href: "#results" },
  { label: "Work", hint: "section", href: "#work" },
  { label: "Index", hint: "section", href: "#index" },
  { label: "Log", hint: "section", href: "#log" },
  { label: "Contact", hint: "section", href: "#contact" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const input = useRef(null);
  const opener = useRef(null);

  const items = useMemo(() => {
    const all = [
      ...base,
      ...cases.map((c) => ({ label: c.name, hint: "project", href: `#${c.id}` })),
      { label: "Copy email", hint: person.email, action: "copy" },
      { label: "GitHub", hint: "opens new tab", href: person.github, ext: true },
      { label: "LinkedIn", hint: "opens new tab", href: person.linkedin, ext: true },
    ];
    const s = q.trim().toLowerCase();
    return s ? all.filter((i) => i.label.toLowerCase().includes(s)) : all;
  }, [q]);

  useEffect(() => {
    function onKey(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        opener.current = document.activeElement;
        setOpen((o) => !o);
      }
    }
    function onOpen() {
      opener.current = document.activeElement;
      setOpen(true);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQ("");
      setSel(0);
      setTimeout(() => input.current?.focus(), 0);
    } else {
      opener.current?.focus?.();
    }
  }, [open]);

  function run(item) {
    setOpen(false);
    if (!item) return;
    if (item.action === "copy") {
      navigator.clipboard?.writeText(person.email).catch(() => {});
      return;
    }
    if (item.ext) window.open(item.href, "_blank", "noopener");
    else window.location.hash = item.href;
  }

  if (!open) return null;

  return (
    <div className="pal-back" onMouseDown={() => setOpen(false)}>
      <div
        className="pal"
        role="dialog"
        aria-modal="true"
        aria-label="Jump to"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
          if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, items.length - 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
          if (e.key === "Enter") run(items[sel]);
        }}
      >
        <div className="pal-in">
          <span className="lime">&gt;</span>
          <input
            ref={input}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            placeholder="jump to a section or project"
            aria-label="Search sections and projects"
          />
          <kbd>esc</kbd>
        </div>
        <ul className="pal-list" role="listbox">
          {items.map((item, i) => (
            <li
              key={item.label}
              role="option"
              aria-selected={i === sel}
              className={i === sel ? "sel" : ""}
              onMouseEnter={() => setSel(i)}
              onClick={() => run(item)}
            >
              <span>{item.label}</span>
              <span className="pal-hint">{item.hint}</span>
            </li>
          ))}
          {items.length === 0 && <li className="pal-empty">Nothing matches. Try “rls” or “contact”.</li>}
        </ul>
      </div>
    </div>
  );
}

export function PaletteButton() {
  return (
    <button type="button" className="kbd-btn" onClick={() => window.dispatchEvent(new Event("open-palette"))} aria-label="Open quick jump (Ctrl or Cmd plus K)">
      <kbd>⌘</kbd>
      <kbd>K</kbd>
    </button>
  );
}
