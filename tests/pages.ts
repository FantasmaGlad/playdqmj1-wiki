import { LOCALES } from "../src/locales/index.ts";
import { VIEWS } from "../src/pages.ts";

export const PAGES = VIEWS.flatMap(({ path, changed, render }) => LOCALES.map((locale) => ({ locale, path, changed, html: render(locale) })));
export const HOMES = PAGES.filter(({ path }) => path === "/");
export const PROJECTS = PAGES.filter(({ path }) => path === "/project/");
