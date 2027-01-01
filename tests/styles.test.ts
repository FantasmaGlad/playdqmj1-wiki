import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { pathOf } from "../src/locales/index.ts";
import { renderMissing } from "../src/missing.ts";
import { SHEETS } from "../src/style.ts";
import { framed } from "./chrome.ts";
import { PAGES } from "./pages.ts";

type Use = { readonly selector: string; readonly used: boolean };
const SELECTORS = `(frame) => {
  const page = frame.contentDocument;
  const rules = (list) => [...list].flatMap((rule) => (rule.selectorText === undefined ? rules(rule.cssRules) : [rule.selectorText]));
  const split = (text) => text.split(/,(?![^(]*\\))/).map((each) => each.trim());
  const plain = (text) => text.replaceAll(/(^|[ >+~])(?=:(?::|hover|focus))/g, "$1*").replaceAll(/::\\w+|:(?:hover|focus-visible|focus)/g, "");
  return [...page.styleSheets].flatMap(({ cssRules }) => rules(cssRules)).flatMap(split).map((selector) => ({ selector, used: page.querySelector(plain(selector)) !== null }));
}`;

async function unused(pages: ReadonlyMap<string, string>): Promise<string[]> {
  const uses = (await framed<Use[]>(pages, [...pages.keys()].map((address) => ({ address, width: 1440, height: 900 })), SELECTORS)).flat();
  assert.ok(uses.length > 1000, `${uses.length} selectors read`);
  const alive = new Set(uses.filter(({ used }) => used).map(({ selector }) => selector));
  return [...new Set(uses.map(({ selector }) => selector))].filter((selector) => !alive.has(selector));
}

test("each selector of the style reaches a page that carries it, and a dead one is seen", async () => {
  const pages = new Map([...PAGES.map(({ locale, path, html }) => [pathOf(locale, path), html] as const), ["/404.html", renderMissing()] as const]);
  assert.deepEqual(await unused(pages), []);
  const planted = new Map([...pages].map(([address, html]) => [address, html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, "").replace("</style>", " @media (min-width: 1px) { .gone a:hover, main { margin: 0 } }</style>")]));
  assert.deepEqual(await unused(planted), [".gone a:hover"]);
});

test("each sheet has its file and is in a page, and a page carries those of its kind alone", () => {
  const folder = new URL("../src/styles/", import.meta.url);
  assert.deepEqual(readdirSync(folder).sort(), SHEETS.map((name) => `${name}.css`).sort());
  const css = new Map(SHEETS.map((name) => [name, readFileSync(new URL(`${name}.css`, folder), "utf8").replaceAll(/\s+/g, " ").trim()]));
  const carried = (html: string): string[] => SHEETS.filter((name) => html.includes(css.get(name) ?? assert.fail(name)));
  for (const { locale, path, html } of PAGES) {
    const own = path === "/" ? ["home"] : path === "/project/" ? ["content", "project"] : ["content"];
    assert.deepEqual(carried(html), ["base", "frame", ...own, ...(locale.lang === "ja" ? ["japanese"] : [])], pathOf(locale, path));
  }
  assert.deepEqual(carried(renderMissing()), ["base", "frame", "missing"]);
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
  const css = readFileSync(new URL("../src/styles/base.css", import.meta.url), "utf8");
  const themes = [...css.matchAll(/:root \{([^}]+)\}/g)].map(([, body = ""]) =>
    Object.fromEntries([...body.matchAll(/--(\w+): (#[0-9a-f]+);/g)].map(([, name, color]) => [name, color])),
  );
  assert.equal(themes.length, 2);
  for (const { ink = "", muted = "", ground = "" } of themes) {
    assert.ok(contrast(ink, ground) >= 7 && contrast(muted, ground) >= 7, JSON.stringify([ink, muted, ground]));
  }
  assert.match(css, /^:focus-visible \{ outline: 2px solid var\(--ink\); outline-offset: 3px; \}$/m);
});
