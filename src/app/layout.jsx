import { GeistSans } from "geist/font/sans";
import localFont from "next/font/local";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import CommandPalette from "@/components/CommandPalette";
import { person } from "@/data/site";
import "./globals.css";

const martian = localFont({
  src: "../fonts/MartianMono-latin.woff2",
  variable: "--font-martian",
  weight: "100 800",
  display: "swap",
});

const siteUrl = "https://parthportfolio-alpha.vercel.app";
const build = (process.env.VERCEL_GIT_COMMIT_SHA || "local").slice(0, 7);

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Parth Verma | AI agents and the tests that check them", template: "%s | Parth Verma" },
  description:
    "Parth Verma builds AI agents and the harnesses that check them: rls (find, fix and prove Supabase RLS holes), Tripwire (agent behaviour evaluation), Forge Bench. CS at VIT Chennai.",
  openGraph: {
    title: "Parth Verma",
    description: "I build AI agents, and the tests that catch them lying.",
    url: siteUrl,
    type: "website",
  },
};

export const viewport = { themeColor: "#08070d" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${martian.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteHeader />
        <CommandPalette />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="foot wrap">
          <span>
            {person.name}, {person.location}
          </span>
          <nav aria-label="Footer" className="foot-nav">
            <Link href="/work">Work</Link>
            <Link href="/projects">Projects</Link>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
          </nav>
          <span>
            updated {person.updated}, build {build}
          </span>
        </footer>
      </body>
    </html>
  );
}
