import { cases } from "@/data/site";

const base = "https://parthportfolio-alpha.vercel.app";

export default function sitemap() {
  const pages = ["", "/work", "/projects", "/about", "/contact", ...cases.map((c) => `/work/${c.id}`)];
  return pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
