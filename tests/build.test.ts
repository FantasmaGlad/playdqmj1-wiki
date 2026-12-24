import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { robots } from "../src/crawlers.ts";
import { SITE } from "../src/links.ts";
import { pathOf, urlOf } from "../src/locales/index.ts";
import { renderMissing } from "../src/missing.ts";
import { PAGES } from "./pages.ts";

const root = new URL("../", import.meta.url);
const filesOf = (folder: string): string[] =>
  readdirSync(new URL(folder, root), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => `${entry.parentPath}/${entry.name}`.slice(fileURLToPath(new URL(folder, root)).length))
    .map((name) => name.replace(/^\//, ""))
    .sort();
const published = (name: string): string => readFileSync(new URL(`dist/${name}`, root), "utf8");

execFileSync(process.execPath, [fileURLToPath(new URL("src/build.ts", root))]);

test("the published folder holds each page at its address and nothing unexpected", () => {
  const pages = PAGES.map(({ locale, path, html }) => ({ file: `${pathOf(locale, path)}index.html`.slice(1), html }));
  for (const { file, html } of pages) assert.equal(published(file), html, file);
  assert.equal(published("404.html"), renderMissing());
  assert.equal(published("robots.txt"), robots);
  const listed = [...published("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.deepEqual(listed, PAGES.map(({ locale, path }) => urlOf(locale, path)));
  const written = [...pages.map(({ file }) => file), "404.html", "robots.txt", "sitemap.xml"];
  assert.deepEqual(filesOf("dist/"), [...filesOf("public/"), ...written].sort());
});

test("the published folder answers for the domain and for the search engines", () => {
  assert.equal(published("CNAME"), "dqmj1.wiki\n");
  assert.equal(published(".nojekyll"), "");
  const keys = filesOf("dist/").filter((name) => /^[0-9a-f]+\.txt$/.test(name));
  assert.equal(keys.length, 1);
  assert.equal(`${published(keys[0] ?? "")}.txt`, keys[0]);
  assert.match(keys[0] ?? "", /^[0-9a-f]{32}\.txt$/);
  const publication = readFileSync(new URL(".github/workflows/pages.yml", root), "utf8");
  assert.ok(publication.includes(` scripts/announce.sh ${new URL(SITE).host} public <<< `));
  assert.ok(publication.includes(`(scripts/changed-addresses.sh dist/sitemap.xml ${SITE}/sitemap.xml)`));
});
