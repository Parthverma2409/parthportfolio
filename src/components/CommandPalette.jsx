"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { cases, person } from "@/data/site";

const pages = [
  { label: "Home", hint: "page", href: "/" },
  { label: "Work", hint: "page", href: "/work" },
  { label: "Projects", hint: "page", href: "/projects" },
  { label: "About", hint: "page", href: "/about" },
  { label: "Contact", hint: "page", href: "/contact" },
];

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState(false);
  const input = useRef(null);
  const opener = useRef(null);

  const items = useMemo(() => {
    const all = [
      ...pages,
      ...cases.map((c) => ({ label: c.name, hint: "project", href: `/work/${c.id}` })),
      { label: "Copy email address", hint: person.email, action: "copy" },
      { label: "GitHub", hint: "opens in a new tab", href: person.github, ext: true },
      { label: "LinkedIn", hint: "opens in a new tab", href: person.linkedin, ext: true },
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
      setCopied(false);
      setTimeout(() => input.current?.focus(), 0);
    } else {
      opener.current?.focus?.();
    }
  }, [open]);

  function run(item) {
    if (!item) return;
    if (item.action === "copy") {
      navigator.clipboard?.writeText(person.email).then(() => setCopied(true)).catch(() => {});
      setTimeout(() => setOpen(false), 700);
      return;
    }
    setOpen(false);
    if (item.ext) window.open(item.href, "_blank", "noopener");
    else router.push(item.href);
  }

  if (!open) return null;

  return (
    <div className="pal-back" onMouseDown={() => setOpen(false)}>
      <div
        className="pal"
        role="dialog"
        aria-modal="true"
        aria-label="Go to"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
          if (e.key === "ArrowDown") { e.preventDefault(); setSel((s) => Math.min(s + 1, items.length - 1)); }
          if (e.key === "ArrowUp") { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
          if (e.key === "Enter") run(items[sel]);
        }}
      >
        <div className="pal-in">
          <input
            ref={input}
            value={q}
            onChange={(e) => { setQ(e.target.value); setSel(0); }}
            placeholder="Go to a page or project"
            aria-label="Search pages and projects"
          />
          <kbd>esc</kbd>
        </div>
        <ul className="pal-list" role="listbox" aria-label="Results">
          {items.map((item, i) => (
            <li
              key={item.label}
              role="option"
              aria-selected={i === sel}
              className={i === sel ? "sel" : ""}
              onMouseEnter={() => setSel(i)}
              onClick={() => run(item)}
            >
              <span>{item.action === "copy" && copied ? "Copied" : item.label}</span>
              <span className="pal-hint">{item.hint}</span>
            </li>
          ))}
          {items.length === 0 && <li className="pal-empty">No page or project matches “{q}”. Try “rls” or “contact”.</li>}
        </ul>
      </div>
    </div>
  );
}

export function PaletteButton() {
  return (
    <button
      type="button"
      className="kbd-btn"
      onClick={() => window.dispatchEvent(new Event("open-palette"))}
      aria-label="Open quick search (Ctrl or Cmd plus K)"
    >
      <kbd>⌘</kbd>
      <kbd>K</kbd>
    </button>
  );
}
