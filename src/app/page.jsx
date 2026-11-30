import Link from "next/link";
import Hero from "@/components/Hero";
import { SectionTitle, WorkRow } from "@/components/ui";
import { results, cases } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="sec wrap" aria-labelledby="results-h">
        <SectionTitle id="results-h">Results</SectionTitle>
        <div className="table-scroll">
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
                    <Link href={r.href}>{r.subject}</Link>
                  </th>
                  <td className="results-n">{r.result}</td>
                  <td>{r.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec wrap" aria-labelledby="sel-h">
        <SectionTitle
          id="sel-h"
          aside={
            <Link href="/work" className="sec-link">
              All work
            </Link>
          }
        >
          Selected work
        </SectionTitle>
        <ul className="work-list">
          {cases.slice(0, 3).map((c) => (
            <WorkRow key={c.id} c={c} />
          ))}
        </ul>
      </section>

      <section className="sec wrap home-end" aria-labelledby="end-h">
        <h2 id="end-h" className="end-line">
          Looking for a summer 2027 internship in agents, evals or product engineering.
        </h2>
        <div className="end-links">
          <Link href="/contact" className="btn btn-accent">
            Contact me
          </Link>
          <Link href="/about" className="btn btn-ghost">
            Read about me
          </Link>
        </div>
      </section>
    </>
  );
}
