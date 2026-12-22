import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { robots, sitemap } from "./crawlers.ts";
import { HOME, renderHome } from "./home.ts";
import { LOCALES, pathOf, urlOf } from "./locales/index.ts";
import { renderMissing } from "./missing.ts";

const root = join(import.meta.dirname, "..");
const output = join(root, "dist");

rmSync(output, { recursive: true, force: true });
cpSync(join(root, "public"), output, { recursive: true });
for (const locale of LOCALES) {
  const folder = join(output, pathOf(locale));
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, "index.html"), renderHome(locale));
}
writeFileSync(join(output, "404.html"), renderMissing());
writeFileSync(join(output, "robots.txt"), robots);
writeFileSync(join(output, "sitemap.xml"), sitemap(LOCALES.map((locale) => ({ url: urlOf(locale), changed: HOME.changed }))));
