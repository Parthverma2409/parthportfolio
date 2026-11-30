import CopyEmail from "@/components/CopyEmail";
import Clock from "@/components/Clock";
import { person } from "@/data/site";

export const metadata = { title: "Contact" };

const topics = [
  ["Internships", "Summer 2027, May to July, in India or abroad. Agents, evals or product engineering."],
  ["rls", "Want rls to check your Supabase app? Ask for beta access."],
  ["Agent evaluation", "Building an agent and unsure it does what it says? I'm happy to talk about how to test it."],
];

export default function ContactPage() {
  return (
    <section className="wrap contact-page" aria-labelledby="contact-h">
      <h1 id="contact-h" className="contact-h">
        Building agents, or need someone to test yours? Write to me.
      </h1>
      <CopyEmail email={person.email} />
      <p className="contact-meta">
        It&apos;s <Clock /> in Chennai right now.
      </p>

      <dl className="topics">
        {topics.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      <p className="contact-links">
        <a href={person.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={person.linkedin} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </p>
    </section>
  );
}
