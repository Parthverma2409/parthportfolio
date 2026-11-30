"use client";

import { useCallback, useEffect, useState } from "react";
import ParticleField from "@/components/ParticleField";
import { claims, person } from "@/data/site";

export default function Hero() {
  const [count, setCount] = useState(null);
  const [shown, setShown] = useState(0);
  const onReady = useCallback((n) => setCount(n), []);

  // tick the claims off one at a time once the page has loaded
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(claims.length + 2);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= claims.length + 2) clearInterval(id);
    }, 380);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-h">
      <ParticleField onReady={onReady} />
      <div className="hero-glow" aria-hidden="true" />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="prompt">
            <span className="lime">&gt;</span> whoami<span className="caret" aria-hidden="true" />
          </p>
          <h1 id="hero-h" className="hero-h">
            <span className="dim">I build AI</span>
            <br /> agents, <span className="dim">and</span>
            <br /> the tests
            <br /> <span className="dim">that</span> catch
            <br /> them <span className="lime">lying.</span>
          </h1>
          <p className="hero-sub">
            CS undergrad at VIT Chennai. I build agents, then build the harness that checks whether they actually did the job
            or only said they did.
          </p>
          <div className="hero-cta">
            <a className="btn btn-lime" href="#work">
              see the work <span aria-hidden="true">→</span>
            </a>
            <a className="btn btn-ghost" href="#contact">
              get in touch
            </a>
          </div>
          <p className="hero-hint">
            <span className="hint-fine">move your cursor through the planet</span>
            <span className="hint-coarse">drag your finger across the planet</span>
          </p>
        </div>

        <div className="hero-term" role="group" aria-label="Claims checked against evidence">
          <div className="win-bar">
            <span className="dots" aria-hidden="true">
              <i /> <i /> <i />
            </span>
            <span>parth@portfolio:~</span>
          </div>
          <div className="win-body">
            <p className="cmd">
              <span className="lime">$</span> eval --subject parth
            </p>
            <p className="muted">&gt; checking {claims.length} claims against evidence...</p>
            <ul className="claims">
              {claims.map(([k, v, href], i) => (
                <li key={k} className={shown > i ? "on" : ""}>
                  <a href={href}>
                    <span className="claim-k">{k}</span>
                    <span className="claim-v">{v}</span>
                    <span className="claim-ok" aria-label="verified">
                      ✓
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <p className={`verdict ${shown > claims.length ? "on" : ""}`}>All claims verified.</p>
            <p className={`ready ${shown > claims.length + 1 ? "on" : ""}`}>
              &gt; ready for what&apos;s next<span className="caret" aria-hidden="true" />
            </p>
          </div>
        </div>
      </div>

      <div className="wrap stats" aria-label="Quick stats">
        <span className="stats-label">// quick stats</span>
        <div className="stat">
          <b>5</b>
          <span>flagship projects</span>
        </div>
        <div className="stat">
          <b>12</b>
          <span>developers on rls</span>
        </div>
        <div className="stat">
          <b>{count ? count.toLocaleString("en-US") : "1,048,576"}</b>
          <span>particles in this hero</span>
        </div>
        <span className="stats-coords">
          <i className="live" aria-hidden="true" /> {person.coords}
        </span>
      </div>
    </section>
  );
}
