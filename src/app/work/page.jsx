import { PageHead, WorkRow } from "@/components/ui";
import { cases } from "@/data/site";

export const metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <PageHead
        title="Work"
        intro="Five projects that show how I work: build the agent, then build the thing that checks it. Each one has its own page with how it works and where it stands."
      />
      <section className="wrap" aria-label="Projects">
        <ul className="work-list work-list-full">
          {cases.map((c) => (
            <WorkRow key={c.id} c={c} />
          ))}
        </ul>
      </section>
    </>
  );
}
