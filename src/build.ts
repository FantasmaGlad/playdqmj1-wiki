import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { robots, sitemap } from "./crawlers.ts";
import { LOCALES, pathOf, urlOf } from "./locales/index.ts";
import { renderMissing } from "./missing.ts";
import { VIEWS } from "./pages.ts";

const root = join(import.meta.dirname, "..");
const output = join(root, "dist");

rmSync(output, { recursive: true, force: true });
cpSync(join(root, "public"), output, { recursive: true });
const pages = VIEWS.flatMap((view) => LOCALES.map((locale) => ({ ...view, locale })));
for (const { locale, path, render } of pages) {
  const folder = join(output, pathOf(locale, path));
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "index.html"), render(locale));
}
writeFileSync(join(output, "404.html"), renderMissing());
writeFileSync(join(output, "robots.txt"), robots);
writeFileSync(join(output, "sitemap.xml"), sitemap(pages.map(({ locale, path, changed }) => ({ url: urlOf(locale, path), changed }))));
