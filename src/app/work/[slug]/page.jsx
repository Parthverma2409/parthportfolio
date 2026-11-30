import Link from "next/link";
import { notFound } from "next/navigation";
import RunReplay from "@/components/RunReplay";
import { Facts, Status, Steps } from "@/components/ui";
import { cases } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = cases.find((x) => x.id === slug);
  return c ? { title: c.name, description: c.oneLine } : {};
}

export default async function CasePage({ params }) {
  const { slug } = await params;
  const i = cases.findIndex((x) => x.id === slug);
  if (i === -1) notFound();
  const c = cases[i];
  const prev = cases[(i - 1 + cases.length) % cases.length];
  const next = cases[(i + 1) % cases.length];

  return (
    <article className="case-page" aria-labelledby="case-h">
      <header className="page-head wrap">
        <p className="crumbs">
          <Link href="/work">Work</Link>
          <span aria-hidden="true">/</span>
          <span>{c.name}</span>
        </p>
        <h1 id="case-h" className="page-title">
          {c.name}
        </h1>
        <p className="case-status">
          <Status status={c.status}>{c.statusText}</Status>
        </p>
        <p className="page-intro">{c.oneLine}</p>
      </header>

      <div className="wrap case-body">
        <div className="prose">
          <p className="lede">{c.why}</p>
          {c.questions && (
            <>
              <h2 className="label">Research questions</h2>
              <ol className="qs">
                {c.questions.map((q) => (
                  <li key={q}>{q}</li>
                ))}
              </ol>
            </>
          )}
          <h2 className="label">Where it stands</h2>
          <p className="outcome">{c.outcome}</p>
        </div>
        <aside aria-label="Key facts">
          <Facts facts={c.facts} links={c.links} />
        </aside>
      </div>

      {c.steps && (
        <section className="wrap case-steps" aria-labelledby="how-h">
          <h2 id="how-h" className="label">
            How it works
          </h2>
          <Steps steps={c.steps} label={`How ${c.name} works`} variant={c.id} />
        </section>
      )}

      {c.id === "rls" && (
        <section className="wrap case-demo" aria-labelledby="demo-h">
          <h2 id="demo-h" className="label">
            A run against the test app
          </h2>
          <RunReplay />
        </section>
      )}

      <nav className="wrap case-nav" aria-label="More work">
        <Link href={`/work/${prev.id}`} className="case-nav-link">
          <span>Previous</span>
          <b>{prev.name}</b>
        </Link>
        <Link href={`/work/${next.id}`} className="case-nav-link case-nav-next">
          <span>Next</span>
          <b>{next.name}</b>
        </Link>
      </nav>
    </article>
  );
}
