import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const siteUrl = "https://parthportfolio-alpha.vercel.app";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Parth Verma | AI agents and the evals that check them",
  description:
    "Parth Verma builds AI agents and evaluation harnesses: rls (find, fix and prove Supabase RLS holes), Tripwire (agent behaviour evaluation), Forge Bench. CS at VIT Chennai.",
  openGraph: {
    title: "Parth Verma",
    description: "I build AI agents, and the harnesses that check whether they actually did the job.",
    url: siteUrl,
    type: "website",
  },
};

export const viewport = { themeColor: "#E8EBEE" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
