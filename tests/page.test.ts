import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { test } from "node:test";
import { brotliCompressSync } from "node:zlib";
import { renderMissing } from "../src/missing.ts";
import { PAGES } from "./pages.ts";

const MOST_BYTES = 10_240;
const EVERY = [...PAGES.map(({ html }) => html), renderMissing()];
const links = (html: string): string[] => [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map(([, href = ""]) => href);

test("the page leads to the game, then to the code on GitHub and on Codeberg", () => {
  for (const { locale, html } of PAGES) {
    const main = html.slice(html.indexOf("<main>"), html.indexOf("</main>"));
    assert.deepEqual(links(main), [
      "https://play.dqmj1.wiki",
      "https://github.com/FantasmaGlad/playdqmj1-client",
      "https://codeberg.org/FantasmaGlad/playdqmj1-client",
    ]);
    assert.ok(main.includes(`href="https://play.dqmj1.wiki">${locale.play}</a>`));
    for (const name of ["GitHub", "Codeberg"]) {
      assert.match(main, new RegExp(`aria-label="${name}" title="${name}"><svg [^>]*aria-hidden="true">`));
    }
  }
});

test("the footer holds the same links in every language and says whom the rights belong to", () => {
  const kinds = PAGES.map(({ locale, html }) => {
    const footer = html.slice(html.indexOf("<footer>"));
    assert.ok(footer.includes(locale.footer.rights) && locale.footer.rights.split("SQUARE ENIX").length === 3);
    return links(footer).map((href) => href.replace(/^(https:\/\/security\.dqmj1\.wiki)\/(fr|ja)\/$/, "$1/"));
  });
  assert.equal(kinds[0]?.length, 11);
  for (const kind of kinds) assert.deepEqual(kind, kinds[0]);
});

test("a page needs one request, runs no script and allows its own style only", () => {
  for (const html of EVERY) {
    assert.deepEqual(html.replace(/<script type="application\/ld\+json">/, "").match(/<script|<iframe|<img|\ssrc=|@import|url\((?!#)/g), null);
    assert.equal(html.match(/<link rel="stylesheet"/), null);
    const style = /<style>([^]*?)<\/style>/.exec(html)?.[1] ?? "";
    const digest = createHash("sha256").update(style).digest("base64");
    const policy = `default-src 'none'; style-src 'sha256-${digest}'; base-uri 'none'; form-action 'none'`;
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
    assert.equal(html.match(/<h1>/g)?.length, 1);
    assert.ok(!html.includes("<h3"));
    if (html.includes("<h2>")) assert.ok(html.indexOf("<h1>") < html.indexOf("<h2>"));
  }
});
