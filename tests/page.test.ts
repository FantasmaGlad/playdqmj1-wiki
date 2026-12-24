import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { brotliCompressSync } from "node:zlib";
import { pathOf } from "../src/locales/index.ts";
import { CODEBERG, GITHUB } from "../src/logos.ts";
import { renderMissing } from "../src/missing.ts";
import { HOMES, PAGES } from "./pages.ts";

const MOST_BYTES = 10_240;
const EVERY = [...PAGES.map(({ html }) => html), renderMissing()];
const links = (html: string): string[] => [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(([, href = ""]) => href);

test("the page leads to the game, then to the code on GitHub and on Codeberg", () => {
  for (const { locale, html } of HOMES) {
    const main = html.slice(html.indexOf("<main>"), html.indexOf("</main>"));
    assert.deepEqual(links(main), [
      `https://play.dqmj1.wiki${pathOf(locale)}`,
      "https://github.com/FantasmaGlad/playdqmj1-client",
      "https://codeberg.org/FantasmaGlad/playdqmj1-client",
    ]);
    assert.ok(main.includes(`href="https://play.dqmj1.wiki${pathOf(locale)}">${locale.play}</a>`));
    for (const name of ["GitHub", "Codeberg"]) {
      assert.match(main, new RegExp(`aria-label="${name}" title="${name}"><svg [^>]*aria-hidden="true">`));
    }
  }
});

test("the page says what works, what does not and what is planned before it offers the viewer", () => {
  for (const { locale, html } of HOMES) {
    const before = html.slice(html.indexOf("<main>"), html.indexOf('class="play"'));
    assert.deepEqual([...before.matchAll(/<li>([^<]+)<\/li>/g)].map(([, line]) => line), locale.progress, locale.lang);
    assert.equal(html.split(locale.progress[0]).length, 2, locale.lang);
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

test("a page needs nothing but its icon, runs no script and allows its own style only", () => {
  for (const html of EVERY) {
    assert.deepEqual(html.replace(/<script type="application\/ld\+json">/, "").match(/<script|<iframe|<img|\ssrc=|@import|url\((?!#)/g), null);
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
  assert.match(css, /a:focus-visible \{ outline: 2px solid var\(--ink\); outline-offset: 3px; \}/);
});

test("a page has one title, and its other titles follow it", () => {
  for (const html of EVERY) {
    assert.match(html, /^<!doctype html>\n<html lang="(en|fr|ja)">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n/);
    assert.equal(html.match(/<h1>/g)?.length, 1);
    assert.ok(!html.includes("<h3"));
    if (html.includes("<h2>")) assert.ok(html.indexOf("<h1>") < html.indexOf("<h2>"));
  }
});
