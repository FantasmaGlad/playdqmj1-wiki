import { HOME, renderHome } from "../src/home.ts";
import { LOCALES } from "../src/locales/index.ts";

export const PAGES = LOCALES.map((locale) => ({ locale, path: HOME.path, html: renderHome(locale) }));
