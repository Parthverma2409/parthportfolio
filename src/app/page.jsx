import Hero from "@/components/Hero";
import RunReplay from "@/components/RunReplay";
import CopyEmail from "@/components/CopyEmail";
import CommandPalette, { PaletteButton } from "@/components/CommandPalette";
import { person, results, cases, index, log, stack, tools } from "@/data/site";

const nav = [
  ["about", "#log"],
  ["work", "#work"],
  ["projects", "#index"],
  ["contact", "#contact"],
];

function SecHead({ id, title, note }) {
  return (
    <div className="sec-head">
      <h2 id={id}>
        <i className="sq" aria-hidden="true" />
        {title}
      </h2>
      <span className="sec-rule" aria-hidden="true" />
      {note && <p className="sec-note">{note}</p>}
    </div>
  );
}

function Pill({ status, children }) {
  return <span className={`pill pill-${status}`}>{children}</span>;
}

function Visual({ kind }) {
  if (kind === "wave")
    return (
      <svg viewBox="0 0 400 140" className="viz" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <path
            key={i}
            d={`M0 ${110 - i * 2} C 90 ${110 - i * 2}, 140 ${40 + i * 3}, 200 ${38 + i * 3} S 310 ${110 - i * 2}, 400 ${108 - i * 2}`}
            fill="none"
            stroke="currentColor"
            strokeOpacity={0.12 + i * 0.045}
          />
        ))}
        <circle cx="200" cy="38" r="3" className="viz-dot" />
      </svg>
    );
  if (kind === "cube")
    return (
      <svg viewBox="0 0 400 140" className="viz" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeOpacity="0.7">
          <path d="M200 22 L252 48 L252 104 L200 130 L148 104 L148 48 Z" />
          <path d="M148 48 L200 74 L252 48 M200 74 L200 130" />
        </g>
        <g fill="none" stroke="currentColor" strokeOpacity="0.18">
          <path d="M200 6 L276 44 L276 112 L200 150 L124 112 L124 44 Z" />
        </g>
      </svg>
    );
  if (kind === "frames")
    return (
      <svg viewBox="0 0 400 140" className="viz" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={70 + i * 26} y={30 + Math.abs(4 - i) * 6} width="56" height={80 - Math.abs(4 - i) * 12} rx="3" fill="none" stroke="currentColor" strokeOpacity={0.15 + (4 - Math.abs(4 - i)) * 0.15} />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 400 140" className="viz" aria-hidden="true">
      {[18, 32, 46, 60].map((r, i) => (
        <ellipse key={r} cx="200" cy="70" rx={r * 2.2} ry={r} fill="none" stroke="currentColor" strokeOpacity={0.6 - i * 0.12} strokeDasharray={i % 2 ? "3 5" : "none"} />
      ))}
    </svg>
  );
}

const visualFor = { tripwire: "wave", "forge-bench": "cube", thirukkural: "frames", qed: "rings" };
const pillText = { shipped: "shipped", running: "in progress", paused: "paused" };

function Case({ c }) {
  return (
    <article className="case" id={c.id} aria-labelledby={`${c.id}-h`}>
      <div className="case-top">
        <h3 id={`${c.id}-h`}>{c.name}</h3>
        <Pill status={c.status}>{pillText[c.status]}</Pill>
        <span className="sec-rule" aria-hidden="true" />
        <p className="sec-note">{c.oneLine}</p>
      </div>
      <div className="case-grid">
        <div className="case-text">
          <p>{c.why}</p>
          {c.questions && (
            <ul className="qs">
              {c.questions.map((q, i) => (
                <li key={q}>
                  <span className="lime">Q{i + 1}</span> {q}
                </li>
              ))}
            </ul>
          )}
          <p className="case-out">
            <span className="lime">&gt; result</span> {c.outcome}
          </p>
          <div className="chips">
            {c.stack.map((s) => (
              <span key={s} className="chip">
                {s}
              </span>
            ))}
          </div>
          {c.links.length > 0 && (
            <p className="case-links">
              {c.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </p>
          )}
        </div>
        {c.steps ? (
          <ol className="checks">
            {c.steps.map(([t, b]) => (
              <li key={t}>
                <span className="check" aria-hidden="true">✓</span>
                <span>
                  <b>{t}.</b> {b}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <div className="viz-wrap">
            <Visual kind={visualFor[c.id]} />
          </div>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  const [rls, ...rest] = cases;

  return (
    <>
      <CommandPalette />
      <header className="top">
        <div className="wrap top-in">
          <a href="#main" className="logo" aria-label="Parth Verma, home">
            pv<span className="lime">_</span>
          </a>
          <nav aria-label="Sections">
            <ul className="top-nav">
              {nav.map(([label, href], i) => (
                <li key={href}>
                  <a href={href}>
                    <span className="lime">0{i + 1}.</span> {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <span className="status-pill">
            <i className="live" aria-hidden="true" /> open to summer 2027 internships
          </span>
          <PaletteButton />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <Hero />

        <section id="results" className="sec wrap" aria-labelledby="results-h">
          <SecHead id="results-h" title="results" note="Numbers I can back up." />
          <div className="panel table-scroll">
            <table className="results">
              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">Result</th>
                  <th scope="col">What it is</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.subject}>
                    <th scope="row">
                      <a href={r.href}>{r.subject}</a>
                    </th>
                    <td className="lime mono">{r.result}</td>
                    <td>{r.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="work" className="sec wrap" aria-labelledby="work-h">
          <SecHead id="work-h" title="work" note="What I built, how it works, where it stands." />

          <article className="feature" id={rls.id} aria-labelledby="rls-h">
            <div className="panel feature-card">
              <div className="feature-title">
                <h3 id="rls-h">{rls.name}</h3>
                <Pill status="featured">featured</Pill>
                <Pill status={rls.status}>{rls.statusText.toLowerCase()}</Pill>
              </div>
              <p className="feature-line">{rls.oneLine}</p>
              <p>{rls.why}</p>
              <p className="case-out">
                <span className="lime">&gt; result</span> {rls.outcome}
              </p>
              <div className="chips">
                {rls.stack.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
              <p className="muted small">{rls.note}</p>
            </div>
            <RunReplay />
          </article>

          <ol className="pipeline" aria-label="How rls works">
            {rls.steps.map(([t, b], i) => (
              <li key={t} className={i === 1 ? "red" : i === 4 ? "green" : ""}>
                <span className="pipe-n">0{i + 1}</span>
                <b>{t}</b>
                <span>{b}</span>
              </li>
            ))}
          </ol>

          {rest.map((c) => (
            <Case key={c.id} c={c} />
          ))}
        </section>

        <section id="index" className="sec wrap" aria-labelledby="index-h">
          <SecHead id="index-h" title="index" note="More things I have shipped." />
          <ul className="idx">
            {index.map((p) => (
              <li key={p.name}>
                <a href={p.href} target="_blank" rel="noreferrer" className="idx-name">
                  {p.name}
                </a>
                <span className="idx-what">{p.what}</span>
                <span className="idx-stack">{p.stack}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="log" className="sec wrap" aria-labelledby="log-h">
          <SecHead id="log-h" title="log" note="Where I have worked, newest first." />
          <ol className="log">
            {log.map((e) => (
              <li key={e.org + e.when}>
                <span className="log-when">{e.when}</span>
                <i className="log-dot" aria-hidden="true" />
                <div>
                  <p className="log-org">
                    {e.org} <span className="muted">{e.role}</span>
                  </p>
                  <p className="log-text">{e.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="tools-row">
            <h3 className="tools-h">
              <i className="sq" aria-hidden="true" /> tools I reach for
            </h3>
            <div className="chips">
              {tools.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <dl className="stack">
            {stack.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="sec wrap contact" aria-labelledby="contact-h">
          <div>
            <h2 id="contact-h">Building agents, or need someone to test yours? Write to me.</h2>
            <CopyEmail email={person.email} />
          </div>
          <a className="round-cta" href={`mailto:${person.email}`} aria-label="Email Parth">
            <span aria-hidden="true">→</span>
          </a>
          <p className="contact-links">
            <a href={person.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={person.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <span className="muted">{person.location}</span>
          </p>
        </section>
      </main>

      <footer className="foot wrap">
        <span>
          <span className="lime">●</span> {person.name}. Last updated {person.updated}.
        </span>
        <span className="muted">press ⌘K or Ctrl K to jump anywhere</span>
      </footer>
    </>
  );
}
