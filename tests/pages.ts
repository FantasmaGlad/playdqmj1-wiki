import { readFileSync } from "node:fs";
import { LOCALES } from "../src/locales/index.ts";
import { dayOf, VIEWS } from "../src/pages.ts";
import { readProgress } from "../src/progress.ts";

export const SAMPLE_TEXT = readFileSync(new URL("progress.json", import.meta.url), "utf8");
export const SAMPLE = readProgress(SAMPLE_TEXT);
export const PAGES = VIEWS.flatMap((view) => LOCALES.map((locale) => ({ locale, path: view.path, changed: dayOf(view, SAMPLE), html: view.render(locale, SAMPLE) })));
export const HOMES = PAGES.filter(({ path }) => path === "/");
export const PROJECTS = PAGES.filter(({ path }) => path === "/project/");
export const mainOf = (html: string): string => html.slice(html.indexOf("<main"), html.indexOf("</main>"));
