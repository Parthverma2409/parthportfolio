import Link from "next/link";

export function PageHead({ kicker, title, intro, children }) {
  return (
    <header className="page-head wrap">
      {kicker}
      <h1 className="page-title">{title}</h1>
      {intro && <p className="page-intro">{intro}</p>}
      {children}
    </header>
  );
}

export function Status({ status, children }) {
  return <span className={`status status-${status}`}>{children}</span>;
}

export function Steps({ steps, label, variant }) {
  return (
    <ol className={`steps steps-${steps.length}`} aria-label={label}>
      {steps.map(([t, b], i) => (
        <li key={t} className={variant === "rls" ? (i === 1 ? "cold" : i === 4 ? "pass" : "") : ""}>
          <span className="step-n">{String(i + 1).padStart(2, "0")}</span>
          <b>{t}</b>
          <span>{b}</span>
        </li>
      ))}
    </ol>
  );
}

export function Facts({ facts, links = [] }) {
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

export function SectionTitle({ id, children, aside }) {
  return (
    <div className="sec-title">
      <h2 id={id}>{children}</h2>
      <span className="sec-rule" aria-hidden="true" />
      {aside}
    </div>
  );
}

export function WorkRow({ c }) {
  const key = c.facts[1] ?? c.facts[0];
  return (
    <li>
      <Link href={`/work/${c.id}`} className="work-row">
        <span className="work-name">{c.name}</span>
        <span className="work-line">{c.oneLine}</span>
        <span className="work-meta">
          <Status status={c.status}>{c.statusText}</Status>
          <span className="work-fact">
            {key[0]}: {key[1]}
          </span>
        </span>
        <span className="work-go" aria-hidden="true">
          read
        </span>
      </Link>
    </li>
  );
}
