"use client";

import { useState } from "react";

export default function CopyEmail({ email }) {
  const [state, setState] = useState("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2200);
  }

  return (
    <div className="mail">
      <a className="mail-addr" href={`mailto:${email}`}>
        {email}
      </a>
      <button type="button" className="mail-btn" onClick={copy}>
        {state === "copied" ? "Copied" : state === "failed" ? "Select and copy it" : "Copy address"}
      </button>
      <span className="sr-only" aria-live="polite">
        {state === "copied" ? "Email address copied" : ""}
      </span>
    </div>
  );
}
