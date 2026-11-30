import RunReplay from "@/components/RunReplay";
import CopyEmail from "@/components/CopyEmail";
import { person, results, cases, index, log, stack } from "@/data/site";

const nav = [
  ["Results", "#results"],
  ["Work", "#work"],
  ["Index", "#index"],
  ["Log", "#log"],
  ["Contact", "#contact"],
];

function Status({ status, text }) {
  return (
    <span className={`status status-${status}`}>
      <span className="status-dot" aria-hidden="true" />
      {text}
    </span>
  );
}

function Case({ c }) {
  return (
    <article className="case" id={c.id} aria-labelledby={`${c.id}-h`}>
      <header className="case-head">
        <h3 id={`${c.id}-h`} className="case-name">
          {c.name}
        </h3>
        <Status status={c.status} text={c.statusText} />
        <p className="case-line">{c.oneLine}</p>
      </header>

      <div className="case-grid">
        <div className="case-prose">
          <p>{c.why}</p>
          {c.questions && (
            <div className="case-qs">
              <h4>Research questions</h4>
              <ul>
                {c.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ul>
            </div>
          )}
          <div className={`outcome outcome-${c.status}`}>
            <h4>Result</h4>
            <p>{c.outcome}</p>
          </div>
          <p className="case-stack">{c.stack.join(", ")}</p>
          {(c.links.length > 0 || c.note) && (
            <p className="case-links">
              {c.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              ))}
              {c.note && <span className="case-note">{c.note}</span>}
            </p>
          )}
        </div>

        {c.steps && (
          <ol className="steps" aria-label={`How ${c.name} works`}>
            {c.steps.map(([title, body]) => (
              <li key={title}>
                <span className="step-t">{title}</span>
                <span className="step-b">{body}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <header className="top">
        <div className="wrap top-in">
          <a href="#main" className="top-name">
            parth.verma
          </a>
          <nav aria-label="Sections">
            <ul className="top-nav">
              {nav.map(([label, href]) => (
                <li key={href}>
                  <a href={href}>{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="top-ext">
            <a href={person.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={person.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero wrap" aria-labelledby="hero-h">
          <div className="hero-copy">
            <p className="hero-who">{person.name}</p>
            <h1 id="hero-h" className="hero-h">
              I build AI agents, and the tests that catch them lying.
            </h1>
            <p className="hero-intro">{person.intro}</p>
            <ul className="hero-now">
              {person.now.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <p className="hero-cta">
              <a className="btn" href="#work">
                See the work
              </a>
              <a className="btn btn-quiet" href="#contact">
                Get in touch
              </a>
            </p>
          </div>
          <RunReplay />
        </section>

        <section id="results" className="sec wrap" aria-labelledby="results-h">
          <div className="sec-head">
            <h2 id="results-h">Results</h2>
            <p>Numbers I can back up, with where they come from.</p>
          </div>
          <div className="table-scroll">
            <table className="results">
              <thead>
                <tr>
                  <th scope="col">Where</th>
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
          <div className="sec-head">
            <h2 id="work-h">Work</h2>
            <p>Five projects in detail: what each one does, how it works, and where it stands today.</p>
          </div>
          {cases.map((c) => (
            <Case key={c.id} c={c} />
          ))}
        </section>

        <section id="index" className="sec wrap" aria-labelledby="index-h">
          <div className="sec-head">
            <h2 id="index-h">Index</h2>
            <p>Other things I have built and shipped.</p>
          </div>
          <ul className="idx">
            {index.map((p) => (
              <li key={p.name} className="idx-row">
                <a className="idx-name" href={p.href} target="_blank" rel="noreferrer">
                  {p.name}
                </a>
                <span className="idx-what">{p.what}</span>
                <span className="idx-stack">{p.stack}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="log" className="sec wrap" aria-labelledby="log-h">
          <div className="sec-head">
            <h2 id="log-h">Log</h2>
            <p>Where I have worked, newest first.</p>
          </div>
          <ol className="log">
            {log.map((e) => (
              <li key={e.org + e.when} className="log-row">
                <span className="log-when">{e.when}</span>
                <div className="log-body">
                  <p className="log-org">
                    {e.org}
                    <span className="log-role">{e.role}</span>
                  </p>
                  <p className="log-text">{e.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <h3 className="sub-h">Tools I reach for</h3>
          <dl className="stack">
            {stack.map(([k, v]) => (
              <div key={k} className="stack-row">
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="sec wrap contact" aria-labelledby="contact-h">
          <h2 id="contact-h" className="contact-h">
            Building agents, or need someone to test yours? Write to me.
          </h2>
          <CopyEmail email={person.email} />
          <p className="contact-links">
            <a href={person.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={person.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </p>
        </section>
      </main>

      <footer className="foot wrap">
        <p>
          {person.name}, {person.location}. Last updated {person.updated}.
        </p>
      </footer>
    </>
  );
}
