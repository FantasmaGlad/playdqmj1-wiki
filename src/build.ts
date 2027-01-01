import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { robots, sitemap } from "./crawlers.ts";
import { LOCALES, pathOf, urlOf } from "./locales/index.ts";
import { renderMissing } from "./missing.ts";
import { dayOf, VIEWS } from "./pages.ts";
import { loadProgress, requireClaims } from "./progress.ts";

const root = join(import.meta.dirname, "..");
const output = join(root, "dist");
const { values } = parseArgs({ options: { source: { type: "string" } } });
const { text, progress } = await loadProgress(values.source);
if (values.source === undefined) requireClaims(progress);

rmSync(output, { recursive: true, force: true });
cpSync(join(root, "public"), output, { recursive: true });
const pages = VIEWS.flatMap((view) => LOCALES.map((locale) => ({ view, locale })));
for (const { locale, view } of pages) {
  const folder = join(output, pathOf(locale, view.path));
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "index.html"), view.render(locale, progress));
}
writeFileSync(join(output, "404.html"), renderMissing());
writeFileSync(join(output, "progress.json"), text);
writeFileSync(join(output, "robots.txt"), robots);
writeFileSync(join(output, "sitemap.xml"), sitemap(pages.map(({ locale, view }) => ({ url: urlOf(locale, view.path), changed: dayOf(view, progress) }))));
