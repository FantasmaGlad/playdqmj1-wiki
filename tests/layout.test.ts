import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { test } from "node:test";
import { promisify } from "node:util";
import { pathOf } from "../src/locales/index.ts";
import { PAGES } from "./pages.ts";
import { serve } from "./serve.ts";

const WIDTHS = [320, 375, 768, 1440, 2560];
const HEIGHTS = [600, 900, 1440];
const ADDRESSES = new Map(PAGES.map(({ locale, path, html }) => [pathOf(locale, path), html]));
type Measure = Readonly<Record<"width" | "height" | "content" | "end" | "footer" | "whole" | "wide", number>> & { readonly address: string; readonly cut: readonly string[] };

const FRAMES = [...ADDRESSES.keys()].flatMap((address) =>
  WIDTHS.flatMap((width) => HEIGHTS.map((height) => `<iframe src="${address}" width="${width}" height="${height}"></iframe>`)),
);
const MEASURE = `const cutIn = (page) => [...page.querySelectorAll("th, td")].flatMap((cell) => {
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
onload = () => {
  document.body.textContent = JSON.stringify([...document.querySelectorAll("iframe")].map((frame) => {
    const { document: page, innerWidth: width, innerHeight: height } = frame.contentWindow;
    const box = (name) => page.querySelector(name).getBoundingClientRect();
    const last = page.querySelector("main").lastElementChild.getBoundingClientRect();
    return { address: frame.getAttribute("src"), width, height, content: last.bottom, end: box("main").bottom, footer: box("footer").top, whole: page.documentElement.scrollHeight - box("footer").bottom, wide: page.documentElement.scrollWidth, cut: cutIn(page) };
  }));
};`;
const RULER = `<!doctype html><meta charset="utf-8"><style>iframe { border: 0; }</style><body>${FRAMES.join("")}<script>${MEASURE}</script>`;

async function measured(): Promise<Measure[]> {
  const folder = mkdtempSync("/tmp/wiki-layout-");
  const options = ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${folder}`, "--dump-dom"];
  try {
    return await serve(
      (path, response) => void response.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(path === "/ruler" ? RULER : ADDRESSES.get(path)),
      async (origin) => {
        const { stdout } = await promisify(execFile)(process.env["CHROME"] ?? "google-chrome", [...options, `${origin}/ruler`], { timeout: 120_000 });
        return JSON.parse(/<body>(\[.*\])<\/body>/s.exec(stdout)?.[1] ?? assert.fail(stdout.slice(0, 500))) as Measure[];
      },
    );
  } finally {
    rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}

test("the footer starts right under the first screen, or under a taller content, and is whole at every size", async () => {
  const measures = await measured();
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
