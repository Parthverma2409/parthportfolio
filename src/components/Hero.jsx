"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import ParticleField from "@/components/ParticleField";
import Clock from "@/components/Clock";
import { now, person } from "@/data/site";

export default function Hero() {
  const [count, setCount] = useState(null);
  const [shown, setShown] = useState(0);
  const onReady = useCallback((n) => setCount(n), []);

  // print the status lines one at a time, once
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(now.length);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setShown(i);
      if (i >= now.length) clearInterval(id);
    }, 320);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="hero" aria-labelledby="hero-h">
      <ParticleField onReady={onReady} />
      <div className="hero-shade" aria-hidden="true" />
      <span className="crop crop-tl" aria-hidden="true" />
      <span className="crop crop-tr" aria-hidden="true" />
      <span className="crop crop-bl" aria-hidden="true" />
      <span className="crop crop-br" aria-hidden="true" />

      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="prompt">
            <span className="accent">&gt;</span> whoami<span className="caret" aria-hidden="true" />
          </p>
          <h1 id="hero-h" className="hero-h">
            I build AI agents, and the tests that catch them <span className="accent">lying.</span>
          </h1>
          <p className="hero-sub">
            CS undergrad at VIT Chennai, class of 2028. I build agents, then the harness that checks whether they actually did
            the job or only said they did.
          </p>
          <div className="hero-cta">
            <Link className="btn btn-accent" href="/work">
              See the work
            </Link>
            <Link className="btn btn-ghost" href="/contact">
              Get in touch
            </Link>
          </div>
        </div>

        <div className="hero-card" role="group" aria-label="What Parth is doing right now">
          <div className="win-bar">
            <span className="dots" aria-hidden="true">
              <i /> <i /> <i />
            </span>
            <span>~/now</span>
            <Clock seconds />
          </div>
          <dl className="now">
            {now.map(([k, v], i) => (
              <div key={k} className={shown > i ? "on" : ""}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="now-foot">
            <i className="live" aria-hidden="true" /> last updated {person.updated}
          </p>
        </div>
      </div>

      <div className="wrap stats" aria-label="Quick stats">
        <p className="hero-hint">
          <span className="hint-fine">Move your cursor through the planet</span>
          <span className="hint-coarse">Drag a finger across the planet</span>
        </p>
        <div className="stat">
          <b>5</b>
          <span>flagship projects</span>
        </div>
        <div className="stat">
          <b>12</b>
          <span>developers on rls</span>
        </div>
        <div className="stat">
          <b>{(count ?? 1048576).toLocaleString("en-US")}</b>
          <span>particles in this planet</span>
        </div>
        <span className="stats-coords">{person.coords}</span>
      </div>
    </section>
  );
}
