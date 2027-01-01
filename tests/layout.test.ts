import assert from "node:assert/strict";
import { test } from "node:test";
import { pathOf } from "../src/locales/index.ts";
import { framed } from "./chrome.ts";
import { PAGES } from "./pages.ts";

const WIDTHS = [320, 375, 768, 1440, 2560];
const HEIGHTS = [600, 900, 1440];
const ADDRESSES = new Map(PAGES.map(({ locale, path, html }) => [pathOf(locale, path), html]));
type Measure = Readonly<Record<"width" | "height" | "content" | "end" | "footer" | "whole" | "wide", number>> & { readonly address: string; readonly cut: readonly string[] };

const FRAMES = [...ADDRESSES.keys()].flatMap((address) => WIDTHS.flatMap((width) => HEIGHTS.map((height) => ({ address, width, height }))));
const MEASURE = `(frame) => {
const cutIn = (page) => [...page.querySelectorAll("th, td")].flatMap((cell) => {
  const texts = page.createTreeWalker(cell, NodeFilter.SHOW_TEXT);
  const cut = [];
  while (texts.nextNode()) {
    for (const { 0: word, index } of texts.currentNode.data.matchAll(/[\\p{Script=Latin}\\p{Script=Katakana}ー\\d.’]+/gu)) {
      const range = page.createRange();
      range.setStart(texts.currentNode, index);
      range.setEnd(texts.currentNode, index + word.length);
      if (new Set([...range.getClientRects()].map(({ top }) => Math.round(top))).size > 1) cut.push(word);
    }
  }
  return cut;
});
const { document: page, innerWidth: width, innerHeight: height } = frame.contentWindow;
const box = (name) => page.querySelector(name).getBoundingClientRect();
const last = page.querySelector("main").lastElementChild.getBoundingClientRect();
return { address: frame.getAttribute("src"), width, height, content: last.bottom, end: box("main").bottom, footer: box("footer").top, whole: page.documentElement.scrollHeight - box("footer").bottom, wide: page.documentElement.scrollWidth, cut: cutIn(page) };
}`;

test("the footer starts right under the first screen, or under a taller content, and is whole at every size", async () => {
  const measures = await framed<Measure>(ADDRESSES, FRAMES, MEASURE);
  assert.equal(measures.length, FRAMES.length);
  assert.deepEqual([...new Set(measures.map(({ width }) => width))], WIDTHS);
  let [short, tall] = [0, 0];
  for (const { address, width, height, content, end, footer, whole, wide, cut } of measures) {
    const where = `${address} ${width} by ${height}`;
    assert.ok(Math.abs(footer - end) < 1, `${where}: the footer starts at ${footer}, the content ends at ${end}`);
    assert.ok(footer >= height - 1 && footer >= content, `${where}: the footer starts at ${footer}, over a content that ends at ${content}`);
    assert.ok(Math.abs(whole) < 1, `${where}: ${whole} after the footer`);
    assert.equal(wide, width, `${where}: ${wide} wide`);
    assert.deepEqual(cut, [], `${where}: words of a table cut in two`);
    if (content + 128 < height) {
      assert.ok(Math.abs(footer - height) < 1, `${where}: the footer starts at ${footer}`);
      short += 1;
    }
    if (content > height) tall += 1;
  }
  assert.ok(short > 10 && tall > 10, `${short} short, ${tall} tall`);
});
