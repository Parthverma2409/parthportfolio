import { PageHead } from "@/components/ui";
import { index } from "@/data/site";

export const metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHead
        title="Projects"
        intro="Products, client work and experiments outside the five on the Work page. Every link opens the live site or the source."
      />
      <section className="wrap" aria-label="Project list">
        <ul className="idx">
          {index.map((p) => (
            <li key={p.name}>
              <a href={p.href} target="_blank" rel="noreferrer" className="idx-row">
                <span className="idx-name">{p.name}</span>
                <span className="idx-what">{p.what}</span>
                <span className="idx-stack">{p.stack}</span>
                <span className="idx-host">{new URL(p.href).hostname.replace("www.", "")}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
