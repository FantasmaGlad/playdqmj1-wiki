import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { brotliCompressSync } from "node:zlib";
import { pathOf } from "../src/locales/index.ts";
import { CODEBERG, GITHUB } from "../src/logos.ts";
import { renderMissing } from "../src/missing.ts";
import { HOMES, PAGES, PROJECTS } from "./pages.ts";

const MOST_BYTES = 10_240;
const EVERY = [...PAGES.map(({ html }) => html), renderMissing()];
const links = (html: string): string[] => [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(([, href = ""]) => href);

test("each page has the same bar, which leads past itself and marks the page", () => {
  for (const { locale, path, html } of PAGES) {
    const { skip, nav, topics } = locale;
    const views = [["/decompilation/", topics.decompilation.nav], ["/multiplayer/", topics.multiplayer.nav], ["/port/", topics.port.nav], ["/formats/", topics.formats.nav], ["/project/", nav.project]] as const;
    const here = (view: string): string => (view === path ? ' aria-current="page"' : "");
    assert.ok(html.includes(`<body>
<div class="screen">
<a class="skip" href="#content">${skip}</a>
<header>
<nav aria-label="${nav.label}">
<p class="brand"><a href="${pathOf(locale)}"${here("/")}>PlayDQMJ1</a></p>
<ul>
${views.map(([view, name]) => `<li><a href="${pathOf(locale, view)}"${here(view)}>${name}</a></li>`).join("\n")}
</ul>
</nav>
</header>
<main id="content"`), `${locale.lang} ${path}`);
  }
});

test("the footer holds the same links in every language and says whom the rights belong to", () => {
  const kinds = PAGES.map(({ locale, path, html }) => {
    const footer = html.slice(html.indexOf("<footer>"));
    assert.ok(footer.includes(locale.footer.rights));
    for (const holder of ["ARMOR PROJECT", "BIRD STUDIO", "SQUARE ENIX", "SUGIYAMA KOBO"]) {
      assert.ok(locale.footer.rights.includes(holder), `${locale.lang}: ${holder}`);
    }
    const own = links(footer).filter((href) => /^https:\/\/\w+\.dqmj1\.wiki\//.test(href));
    assert.equal(own.length, 8, locale.lang);
    for (const href of own) assert.ok(new URL(href).pathname.startsWith(pathOf(locale)), `${locale.lang}: ${href}`);
    const plain = links(footer).map((href) => href.replace(/^(https:\/\/(?:play|reverse|music|packages|security)\.dqmj1\.wiki)\/(fr|ja)\//, "$1/"));
    assert.equal(plain[4], pathOf(locale, "/project/"));
    return { path, kind: plain.toSpliced(4, 1) };
  });
  for (const { path, kind } of kinds) {
    assert.deepEqual(kind, [
      "https://play.dqmj1.wiki/",
      "https://play.dqmj1.wiki/leaderboards",
      "https://play.dqmj1.wiki/replays",
      "https://play.dqmj1.wiki/status",
      "https://github.com/FantasmaGlad/playdqmj1-client",
      "https://codeberg.org/FantasmaGlad/playdqmj1-client",
      "https://reverse.dqmj1.wiki/",
      "https://music.dqmj1.wiki/",
      "https://packages.dqmj1.wiki/",
      "https://github.com/FantasmaGlad/playdqmj1-client/blob/main/docs/CONTRIBUTING.md",
      "https://security.dqmj1.wiki/",
      path,
      `/fr${path}`,
      `/ja${path}`,
    ]);
  }
});

test("the logos are drawn as their owners draw them", () => {
  const shapes = (svg: string): string[] => [...svg.matchAll(/ d="([^"]+)"/g)].map(([, shape = ""]) => shape);
  const official = readFileSync(new URL("../docs/icons/codeberg.svg", import.meta.url), "utf8");
  assert.equal(shapes(official).length, 2);
  assert.deepEqual(shapes(CODEBERG), shapes(official));
  const css = readFileSync(new URL("../src/styles/home.css", import.meta.url), "utf8");
  assert.match(css, /^\.codeberg \{ fill: var\(--codeberg\); \}$/m);
  const base = readFileSync(new URL("../src/styles/base.css", import.meta.url), "utf8");
  assert.deepEqual([...base.matchAll(/--codeberg: (#\w+);/g)].map(([, color]) => color), ["#2185d0", "#fff"]);
  const mark = createHash("sha256").update(shapes(GITHUB).join()).digest("hex");
  assert.equal(mark, "fd34a5c2908d8dfb0c72c06ccb7de99c7085c2070d1c22682cd4073c960d9873");
});

test("the cover is the picture that was drawn from the one of the readme", () => {
  const picture = readFileSync(new URL("../public/cover.webp", import.meta.url));
  assert.equal(picture.toString("latin1", 0, 4) + picture.toString("latin1", 8, 12), "RIFFWEBP");
  assert.equal(createHash("sha256").update(picture).digest("hex"), "28870c0d887aee5d2c8747fc40148443aadc16252c0242c45f80d88b23c3e490");
});

test("the home page needs its video, the page of the project the cover, and no page anything else but its icon, a script or the style of another", () => {
  const needs = new Map<string, readonly string[]>([
    ...HOMES.map(({ html }) => [html, ["<video", ' src="/viewer.mp4"', ' poster="/viewer.webp"']] as const),
    ...PROJECTS.map(({ html }) => [html, ["<img", ' src="/cover.webp"']] as const),
  ]);
  for (const html of EVERY) {
    const found = html.replaceAll(/<script type="application\/ld\+json">/g, "").match(/<script|<iframe|<img|<video|<audio|<source|<object|<embed|\s(?:src|srcset|poster)=(?:"[^"]*")?|@import|image-set|url\((?!#)[^)]*\)/g);
    assert.deepEqual(found ?? [], needs.get(html) ?? []);
    const related = [...html.matchAll(/<link rel="([^"]+)"/g)].map(([, kind]) => kind);
    assert.deepEqual(related.filter((kind) => !["canonical", "alternate", "icon"].includes(kind ?? "")), []);
    const style = /<style>([^]*?)<\/style>/.exec(html)?.[1] ?? "";
    const digest = createHash("sha256").update(style).digest("base64");
    const policy = `default-src 'none'; style-src 'sha256-${digest}'; img-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'`;
    assert.ok(html.includes(`<meta http-equiv="Content-Security-Policy" content="${policy}">`));
    assert.ok(html.indexOf("Content-Security-Policy") < html.indexOf("<style>"));
    assert.doesNotMatch(html, / style="/);
  }
});

test("a page stays light", () => {
  for (const html of EVERY) {
    const bytes = brotliCompressSync(html).length;
    assert.ok(bytes <= MOST_BYTES, `${bytes} bytes`);
  }
});

test("a page has one title, and its other titles follow it", () => {
  for (const html of EVERY) {
    assert.match(html, /^<!doctype html>\n<html lang="(en|fr|ja)">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n/);
    assert.equal(html.match(/<h1>/g)?.length, 1);
    assert.ok(!html.includes("<h3"));
    if (html.includes("<h2>")) assert.ok(html.indexOf("<h1>") < html.indexOf("<h2>"));
  }
});
