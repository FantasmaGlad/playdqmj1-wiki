import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { brotliCompressSync } from "node:zlib";
import { pathOf } from "../src/locales/index.ts";
import { CODEBERG, GITHUB } from "../src/logos.ts";
import { renderMissing } from "../src/missing.ts";
import { HOMES, mainOf, PAGES } from "./pages.ts";

const MOST_BYTES = 10_240;
const EVERY = [...PAGES.map(({ html }) => html), renderMissing()];
const links = (html: string): string[] => [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(([, href = ""]) => href);

test("the home page says what the project is and its three parts, then leads to the page of the decompilation, to the viewer and to both forges", () => {
  for (const { locale, html } of HOMES) {
    const main = mainOf(html);
    const { heading, lead, parts, decompilation, viewer, code } = locale.home;
    assert.ok(main.includes(`<h1>${heading}</h1>\n<p class="lead">${lead}</p>\n<ul class="parts">`));
    assert.ok(lead.includes("DQMJ1") && locale.home.title.includes("DQMJ1"), locale.lang);
    assert.equal(parts.length, 3);
    assert.deepEqual([...main.matchAll(/<li><b>([^<]+)<\/b> ([^<]+)<\/li>/g)].map(([, name, text]) => [name, text]), parts);
    const ways = [...main.matchAll(/<a (?:class="(\w+)" )?href="([^"]+)">([^<]+)<\/a>/g)].map(([, ...way]) => way);
    assert.deepEqual(ways, [
      ["main", pathOf(locale, "/decompilation/"), decompilation],
      [undefined, `https://play.dqmj1.wiki${pathOf(locale)}`, viewer],
    ]);
    const forges = main.slice(main.indexOf(`<ul class="forges" aria-label="${code}">`));
    const logos = [...forges.matchAll(/<li><a href="([^"]+)" aria-label="(\w+)" title="(\w+)"><svg [^>]*aria-hidden="true">/g)].map(([, ...logo]) => logo);
    assert.deepEqual(logos, [
      ["https://github.com/FantasmaGlad/playdqmj1-decomp", "GitHub", "GitHub"],
      ["https://codeberg.org/FantasmaGlad/playdqmj1-decomp", "Codeberg", "Codeberg"],
    ]);
    assert.ok(main.indexOf("</ul>") < main.indexOf("<a "));
    for (const line of locale.progress) assert.ok(!html.includes(line), line);
  }
});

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
  const css = readFileSync(new URL("../src/style.css", import.meta.url), "utf8");
  assert.deepEqual([...css.matchAll(/--codeberg: (#\w+);/g)].map(([, color]) => color), ["#2185d0", "#fff"]);
  const mark = createHash("sha256").update(shapes(GITHUB).join()).digest("hex");
  assert.equal(mark, "fd34a5c2908d8dfb0c72c06ccb7de99c7085c2070d1c22682cd4073c960d9873");
});

test("the cover is the picture that was drawn from the one of the readme", () => {
  const picture = readFileSync(new URL("../public/cover.webp", import.meta.url));
  assert.equal(picture.toString("latin1", 0, 4) + picture.toString("latin1", 8, 12), "RIFFWEBP");
  assert.equal(createHash("sha256").update(picture).digest("hex"), "28870c0d887aee5d2c8747fc40148443aadc16252c0242c45f80d88b23c3e490");
});

test("a page needs nothing but its icon and the cover, runs no script and allows its own style only", () => {
  for (const html of EVERY) {
    assert.deepEqual(html.replaceAll(/<script type="application\/ld\+json">/g, "").match(/<script|<iframe|<img|\ssrc=|@import|image-set|url\((?!#)[^)]*\)/g), ['url("/cover.webp")']);
    const related = [...html.matchAll(/<link rel="([^"]+)"/g)].map(([, kind]) => kind);
    assert.deepEqual(related.filter((kind) => !["canonical", "alternate", "icon"].includes(kind ?? "")), []);
    const style = /<style>([^]*?)<\/style>/.exec(html)?.[1] ?? "";
    const digest = createHash("sha256").update(style).digest("base64");
    const policy = `default-src 'none'; style-src 'sha256-${digest}'; img-src 'self'; base-uri 'none'; form-action 'none'`;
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

const luminance = (color: string): number => {
  const wide = color.length === 4 ? [...color.slice(1)].map((digit) => digit + digit) : (color.slice(1).match(/../g) ?? []);
  const [red = 0, green = 0, blue = 0] = wide
    .map((pair) => Number.parseInt(pair, 16) / 255)
    .map((part) => (part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4));
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};
const contrast = (one: string, other: string): number => {
  const [high = 0, low = 0] = [luminance(one), luminance(other)].sort((left, right) => right - left);
  return (high + 0.05) / (low + 0.05);
};

test("the text stands out in both themes and the keyboard shows where it is", () => {
  const css = readFileSync(new URL("../src/style.css", import.meta.url), "utf8");
  const themes = [...css.matchAll(/:root \{([^}]+)\}/g)].map(([, body = ""]) =>
    Object.fromEntries([...body.matchAll(/--(\w+): (#[0-9a-f]+);/g)].map(([, name, color]) => [name, color])),
  );
  assert.equal(themes.length, 2);
  for (const { ink = "", muted = "", ground = "" } of themes) {
    assert.ok(contrast(ink, ground) >= 7 && contrast(muted, ground) >= 7, JSON.stringify([ink, muted, ground]));
  }
  assert.match(css, /^:focus-visible \{ outline: 2px solid var\(--ink\); outline-offset: 3px; \}$/m);
});

test("a page has one title, and its other titles follow it", () => {
  for (const html of EVERY) {
    assert.match(html, /^<!doctype html>\n<html lang="(en|fr|ja)">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n/);
    assert.equal(html.match(/<h1>/g)?.length, 1);
    assert.ok(!html.includes("<h3"));
    if (html.includes("<h2>")) assert.ok(html.indexOf("<h1>") < html.indexOf("<h2>"));
  }
});
