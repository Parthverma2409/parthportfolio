import Link from "next/link";
import { PageHead, SectionTitle } from "@/components/ui";
import { log, now, person, stack } from "@/data/site";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHead title="About">
        <div className="about-intro">
          <p>
            I&apos;m Parth, a third-year computer science student at VIT Chennai, graduating in 2028. I like building things
            people use, and I&apos;ve got stubborn about one question: when an AI agent says it finished a job, did it?
          </p>
          <p>
            Most of my recent work is an answer to that, from <Link href="/work/rls">rls</Link>, which proves its own security
            fixes, to <Link href="/work/tripwire">Tripwire</Link>, which measures whether agents describe their own work
            honestly. Before that I did frontend, live streaming and image models, and I still enjoy all three.
          </p>
        </div>
      </PageHead>

      <section className="sec wrap" aria-labelledby="now-h">
        <SectionTitle id="now-h">Right now</SectionTitle>
        <dl className="now-list">
          {now.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="sec wrap" aria-labelledby="log-h">
        <SectionTitle id="log-h">Experience</SectionTitle>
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
      </section>

      <section className="sec wrap" aria-labelledby="stack-h">
        <SectionTitle id="stack-h">What I work with</SectionTitle>
        <dl className="stack">
          {stack.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="about-links">
          <a href={person.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={person.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <Link href="/contact">Contact</Link>
        </p>
      </section>
    </>
  );
}
