import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap nf" aria-labelledby="nf-h">
      <p className="nf-code">404</p>
      <h1 id="nf-h" className="page-title">
        There&apos;s nothing at this address.
      </h1>
      <p className="page-intro">
        The link may point to the old version of this site, which was rebuilt in November 2026.
      </p>
      <p className="end-links">
        <Link href="/work" className="btn btn-accent">
          See the work
        </Link>
        <Link href="/" className="btn btn-ghost">
          Go to the homepage
        </Link>
      </p>
    </section>
  );
}
