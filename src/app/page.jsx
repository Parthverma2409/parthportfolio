import Hero from "@/components/Hero";
import RunReplay from "@/components/RunReplay";
import CopyEmail from "@/components/CopyEmail";
import Clock from "@/components/Clock";
import CommandPalette, { PaletteButton } from "@/components/CommandPalette";
import { person, results, cases, index, log, stack } from "@/data/site";

const sections = [
  ["results", "results"],
  ["work", "work"],
  ["index", "index"],
  ["log", "log"],
  ["contact", "contact"],
];

const build = (process.env.VERCEL_GIT_COMMIT_SHA || "local").slice(0, 7);

function SecHead({ n, id, title, note }) {
  return (
    <header className="sec-head">
      <span className="sec-n" aria-hidden="true">
        {n}
      </span>
      <h2 id={id}>
        <i className="sq" aria-hidden="true" />
        {title}
      </h2>
      <span className="sec-rule" aria-hidden="true" />
      {note && <p className="sec-note">{note}</p>}
    </header>
  );
}

function Status({ status, children }) {
  return <span className={`status status-${status}`}>{children}</span>;
}

function Steps({ steps, label, variant }) {
  return (
    <ol className={`steps steps-${steps.length}`} aria-label={label}>
      {steps.map(([t, b], i) => (
        <li key={t} className={variant === "rls" ? (i === 1 ? "red" : i === 4 ? "green" : "") : ""}>
          <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
          <b>{t}</b>
          <span>{b}</span>
        </li>
      ))}
    </ol>
  );
}

function Facts({ facts, links }) {
  return (
    <div className="facts">
      <dl>
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      {links.length > 0 && (
        <p className="facts-links">
          {links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </p>
      )}
    </div>
  );
}

function Case({ c }) {
  return (
    <article className="case" id={c.id} aria-labelledby={`${c.id}-h`}>
      <div className="case-head">
        <h3 id={`${c.id}-h`}>{c.name}</h3>
        <Status status={c.status}>{c.statusText}</Status>
      </div>
      <p className="case-line">{c.oneLine}</p>
      <div className="case-grid">
        <div className="prose">
          <p>{c.why}</p>
          {c.questions && (
            <ol className="qs">
              {c.questions.map((q) => (
                <li key={q}>{q}</li>
              ))}
            </ol>
          )}
          <h4 className="label">Where it stands</h4>
          <p className="outcome">{c.outcome}</p>
        </div>
        <Facts facts={c.facts} links={c.links} />
      </div>
      {c.steps && <Steps steps={c.steps} label={`How ${c.name} works`} />}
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
          <a href="#main" className="logo" aria-label="Parth Verma, back to top">
            pv<span className="lime">_</span>
          </a>
          <nav aria-label="Sections">
            <ul className="top-nav">
              {sections.map(([id, label], i) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    <span className="nav-n">0{i + 1}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <span className="top-clock">
            Chennai <Clock />
          </span>
          <span className="status-pill">
            <i className="live" aria-hidden="true" />
            <span>open to summer 2027 internships</span>
          </span>
          <PaletteButton />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <Hero />

        <section id="results" className="sec wrap" aria-labelledby="results-h">
          <SecHead n="01" id="results-h" title="results" />
          <div className="panel table-scroll">
            <table className="results">
              <thead>
                <tr>
                  <th scope="col">Project</th>
                  <th scope="col">Result</th>
                  <th scope="col">What it means</th>
                </tr>
              </thead>
              <tbody>
                {results.map((r) => (
                  <tr key={r.subject}>
                    <th scope="row">
                      <a href={r.href}>{r.subject}</a>
                    </th>
                    <td className="results-n">{r.result}</td>
                    <td>{r.detail}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="work" className="sec wrap" aria-labelledby="work-h">
          <SecHead n="02" id="work-h" title="work" note={`${cases.length} projects`} />

          <article className="feature" id={rls.id} aria-labelledby="rls-h">
            <div className="feature-text">
              <div className="case-head">
                <h3 id="rls-h">{rls.name}</h3>
                <Status status={rls.status}>{rls.statusText}</Status>
              </div>
              <p className="case-line">{rls.oneLine}</p>
              <div className="prose">
                <p>{rls.why}</p>
                <h4 className="label">Where it stands</h4>
                <p className="outcome">{rls.outcome}</p>
              </div>
              <Facts facts={rls.facts.filter(([k]) => k === "Stack" || k === "Code")} links={rls.links} />
            </div>
            <RunReplay />
          </article>
          <Steps steps={rls.steps} label="How rls works" variant="rls" />

          {rest.map((c) => (
            <Case key={c.id} c={c} />
          ))}
        </section>

        <section id="index" className="sec wrap" aria-labelledby="index-h">
          <SecHead n="03" id="index-h" title="index" note="smaller things, all shipped" />
          <ul className="idx">
            {index.map((p) => (
              <li key={p.name}>
                <a href={p.href} target="_blank" rel="noreferrer" className="idx-row">
                  <span className="idx-name">{p.name}</span>
                  <span className="idx-what">{p.what}</span>
                  <span className="idx-stack">{p.stack}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="log" className="sec wrap" aria-labelledby="log-h">
          <SecHead n="04" id="log-h" title="log" note="newest first" />
          <ol className="log">
            {log.map((e) => (
              <li key={e.org + e.when}>
                <span className="log-when">{e.when}</span>
                <div className="log-body">
                  <p className="log-org">
                    {e.org}
                    <span>{e.role}</span>
                  </p>
                  <p className="log-text">{e.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="sub-h">What I work with</h3>
          <dl className="stack">
            {stack.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="sec wrap" aria-labelledby="contact-label">
          <SecHead n="05" id="contact-label" title="contact" />
          <div className="contact">
            <p className="contact-h">Building agents, or need someone to test yours? Write to me.</p>
            <CopyEmail email={person.email} />
            <p className="contact-links">
              <a href={person.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={person.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <span>{person.location}</span>
            </p>
          </div>
        </section>
      </main>

      <footer className="foot wrap">
        <span>
          {person.name}, {person.updated}
        </span>
        <span>build {build}</span>
        <span className="foot-k">
          <kbd>Ctrl</kbd> <kbd>K</kbd> to jump anywhere
        </span>
      </footer>
    </>
  );
}
