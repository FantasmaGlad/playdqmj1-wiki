import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { robots } from "../src/crawlers.ts";
import { PROGRESS, SITE } from "../src/links.ts";
import { pathOf, urlOf } from "../src/locales/index.ts";
import { renderMissing } from "../src/missing.ts";
import { PAGES, SAMPLE_TEXT } from "./pages.ts";
import { ANSWERING_MODULE, serve } from "./serve.ts";

const root = new URL("../", import.meta.url);
const filesOf = (folder: string): string[] =>
  readdirSync(new URL(folder, root), { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => `${entry.parentPath}/${entry.name}`.slice(fileURLToPath(new URL(folder, root)).length))
    .map((name) => name.replace(/^\//, ""))
    .sort();
const published = (name: string): string => readFileSync(new URL(`dist/${name}`, root), "utf8");

const build = (path: string) =>
  serve(
    (asked, response) => void response.writeHead(asked === "/progress.json" ? 200 : 404).end(SAMPLE_TEXT),
    (origin) => promisify(execFile)(process.execPath, [fileURLToPath(new URL("src/build.ts", root)), "--source", `${origin}${path}`]),
  );
await build("/progress.json");

test("a build that cannot read the count fails, says why and leaves the folder as it was", async () => {
  const before = filesOf("dist/").map((name) => [name, statSync(new URL(`dist/${name}`, root)).mtimeMs]);
  await assert.rejects(build("/absent"), ({ code, stderr }: { code: number; stderr: string }) => code === 1 && /http\S+\/absent: Error: answers 404/.test(stderr));
  assert.deepEqual(filesOf("dist/").map((name) => [name, statSync(new URL(`dist/${name}`, root)).mtimeMs]), before);
});

test("the published site is built from the real count, and the sample is asked for by name", () => {
  const publication = readFileSync(new URL(".github/workflows/pages.yml", root), "utf8");
  assert.deepEqual(publication.match(/^.*(?:src\/build\.ts|run build).*$/gm), ["      - run: node src/build.ts"]);
  const { scripts } = JSON.parse(readFileSync(new URL("package.json", root), "utf8")) as { scripts: { build: string } };
  assert.equal(scripts.build, "node src/build.ts --source tests/progress.json");
});

test("the public count is refused under the one that the text is written for, and leaves the folder as it was", async (t) => {
  const before = filesOf("dist/").map((name) => [name, statSync(new URL(`dist/${name}`, root)).mtimeMs]);
  const work = mkdtempSync(join(tmpdir(), "build-"));
  t.after(() => rmSync(work, { recursive: true, force: true }));
  const count = JSON.stringify({ ...(JSON.parse(SAMPLE_TEXT) as object), proven: { functions: 525, bytes: 345 } });
  const answer = join(work, "progress.json");
  writeFileSync(answer, count);
  const env = { ...process.env, ANSWERED: PROGRESS, ANSWER: answer };
  const building = promisify(execFile)(process.execPath, ["--import", ANSWERING_MODULE, fileURLToPath(new URL("src/build.ts", root))], { env });
  await assert.rejects(building, ({ stderr }: Error & { stderr: string }) => stderr.includes("525 functions proven, the pages are written for 526"));
  assert.deepEqual(filesOf("dist/").map((name) => [name, statSync(new URL(`dist/${name}`, root)).mtimeMs]), before);
});

test("the published folder holds each page at its address and nothing unexpected", () => {
  const pages = PAGES.map(({ locale, path, html }) => ({ file: `${pathOf(locale, path)}index.html`.slice(1), html }));
  for (const { file, html } of pages) assert.equal(published(file), html, file);
  assert.equal(published("404.html"), renderMissing());
  assert.equal(published("robots.txt"), robots);
  assert.equal(published("progress.json"), SAMPLE_TEXT);
  const listed = [...published("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.deepEqual(listed, PAGES.map(({ locale, path }) => urlOf(locale, path)));
  const written = [...pages.map(({ file }) => file), "404.html", "progress.json", "robots.txt", "sitemap.xml"];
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
  assert.match(publication, /^  schedule:\n    - cron: "\d+ \d+ \* \* \*"$/m, "a build a day");
  assert.ok(publication.includes(`(scripts/changed-addresses.sh dist/sitemap.xml ${SITE}/sitemap.xml)`));
});
