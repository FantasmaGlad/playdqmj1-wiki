import { readFileSync } from "node:fs";
import { SITE } from "../src/links.ts";
import { LOCALES } from "../src/locales/index.ts";
import { dayOf, VIEWS } from "../src/pages.ts";
import { readProgress } from "../src/progress.ts";

export const SAMPLE_TEXT = readFileSync(new URL("progress.json", import.meta.url), "utf8");
export const SAMPLE = readProgress(SAMPLE_TEXT);
export const PAGES = VIEWS.flatMap((view) => LOCALES.map((locale) => ({ locale, path: view.path, changed: dayOf(view, SAMPLE), html: view.render(locale, SAMPLE) })));
export const HOMES = PAGES.filter(({ path }) => path === "/");
export const PROJECTS = PAGES.filter(({ path }) => path === "/project/");
export const mainOf = (html: string): string => html.slice(html.indexOf("<main"), html.indexOf("</main>"));

export const plain = (html: string): string =>
  html.replaceAll(/<[^>]+>/g, " ").replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
export const factsOf = (html: string): object[] => [...html.matchAll(/<script type="application\/ld\+json">([^<]+)</g)].map(([, text = ""]) => JSON.parse(text) as object);
export const leaves = (value: unknown): [string, string][] =>
  Object.entries(value as object).flatMap(([key, item]): [string, string][] => (typeof item === "string" ? [[key, item]] : leaves(item).map(([name, text]) => [Array.isArray(value) ? key : name.replace(/^\d+$/, key), text])));

export function unseen(facts: object, html: string): string[] {
  const shown = plain(html.slice(html.indexOf("<body>")));
  const links = [...html.matchAll(/<(?:a|link) [^>]*href="([^"]+)"/g)].map(([, href = ""]) => href);
  const days = [...html.slice(html.indexOf("<body>")).matchAll(/<time datetime="([^"]+)">/g)].map(([, day = ""]) => day);
  return leaves(facts)
    .filter(([key]) => !["@context", "@type", "inLanguage"].includes(key))
    .filter(([key, text]) => key !== "dateModified" || !days.includes(text))
    .filter(([, text]) => (text.startsWith("https://") ? !links.includes(text) && !links.includes(text.replace(SITE, "")) : !shown.includes(text)))
    .map(([, text]) => text);
}
