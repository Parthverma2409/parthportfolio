"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Clock from "@/components/Clock";
import { PaletteButton } from "@/components/CommandPalette";

const nav = [
  ["Work", "/work"],
  ["Projects", "/projects"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function SiteHeader() {
  const path = usePathname();
  return (
    <header className={`top ${path === "/" ? "top-home" : ""}`}>
      <div className="wrap top-in">
        <Link href="/" className="logo" aria-label="Parth Verma, home">
          parth<span className="accent">.</span>verma
        </Link>
        <nav aria-label="Main">
          <ul className="top-nav">
            {nav.map(([label, href]) => {
              const active = path === href || path.startsWith(href + "/");
              return (
                <li key={href}>
                  <Link href={href} aria-current={active ? "page" : undefined}>
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <span className="top-clock">
          Chennai <Clock />
        </span>
        <PaletteButton />
      </div>
    </header>
  );
}
