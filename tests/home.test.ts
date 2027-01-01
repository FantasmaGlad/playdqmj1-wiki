import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { pathOf } from "../src/locales/index.ts";
import { framed } from "./chrome.ts";
import { HOMES, mainOf } from "./pages.ts";

const MOST_VIDEO = 256 * 1024;
const MOST_POSTER = 64 * 1024;
const WHOLE = [[1920, 1080], [1440, 900], [1366, 768], [1280, 720]] as const;
const SCROLLED = [[1024, 600], [768, 1024], [720, 450], [375, 812], [812, 375]] as const;
const ADDRESSES = new Map(HOMES.map(({ locale, html }) => [pathOf(locale), html]));
type Box = Readonly<Record<"left" | "top" | "right" | "bottom", number>> & { readonly piece: string };
type Shape = { readonly address: string; readonly height: number; readonly footer: number; readonly rows: number; readonly boxes: readonly Box[] };

test("the home page says what the project is, leads to the decompilation, to the viewer and to both forges, then shows the viewer, the three parts and the count", () => {
  for (const { locale, html } of HOMES) {
    const main = mainOf(html);
    const { heading, lead, parts, decompilation, viewer, code } = locale.home;
    const order = [`<h1>${heading}</h1>`, `<p class="lead">${lead}</p>`, '<p class="ways">', '<ul class="forges"', "<video ", '<ul class="parts">', '<p class="count">'].map((piece) => main.indexOf(piece));
    assert.ok(order[0] !== undefined && order[0] > 0);
    assert.deepEqual(order, order.toSorted((one, other) => one - other), `${locale.lang}: the order of the page is the one of the reading`);
    assert.ok(lead.includes("DQMJ1") && locale.home.title.includes("DQMJ1"), locale.lang);
    assert.equal(parts.length, 3);
    assert.deepEqual([...main.matchAll(/<li><b>([^<]+)<\/b> ([^<]+)<\/li>/g)].map(([, name, text]) => [name, text]), parts);
    const ways = [...main.matchAll(/<a (?:class="(\w+)" )?href="([^"]+)">([^<]+)<\/a>/g)].map(([, ...way]) => way);
    assert.deepEqual(ways, [
      ["main", pathOf(locale, "/decompilation/"), decompilation],
      [undefined, `https://play.dqmj1.wiki${pathOf(locale)}`, viewer],
    ]);
    const forges = main.slice(main.indexOf(`<ul class="forges" aria-label="${code}">`), main.indexOf("<video "));
    const logos = [...forges.matchAll(/<li><a href="([^"]+)" aria-label="(\w+)" title="(\w+)"><svg [^>]*aria-hidden="true">/g)].map(([, ...logo]) => logo);
    assert.deepEqual(logos, [
      ["https://github.com/FantasmaGlad/playdqmj1-decomp", "GitHub", "GitHub"],
      ["https://codeberg.org/FantasmaGlad/playdqmj1-decomp", "Codeberg", "Codeberg"],
    ]);
    for (const line of locale.progress) assert.ok(!html.includes(line), line);
  }
});

test("the video of the viewer waits for the reader, keeps its place and says what it shows", () => {
  for (const { locale, html } of HOMES) {
    const videos = [...mainOf(html).matchAll(/<video ([^>]*)><\/video>/g)].map(([, attributes]) => attributes);
    assert.deepEqual(videos, [`src="/viewer.mp4" poster="/viewer.webp" width="1280" height="720" controls muted loop playsinline preload="none" aria-label="${locale.home.video}"`]);
    assert.ok(!html.includes("autoplay"));
  }
});

test("the video is silent, starts before it is whole, has the shape of its poster, and both stay light", () => {
  const video = readFileSync(new URL("../public/viewer.mp4", import.meta.url));
  const poster = readFileSync(new URL("../public/viewer.webp", import.meta.url));
  assert.ok(video.length <= MOST_VIDEO, `${video.length} bytes`);
  assert.ok(poster.length <= MOST_POSTER, `${poster.length} bytes`);
  assert.equal(video.toString("latin1", 4, 8), "ftyp");
  const index = video.indexOf("moov");
  assert.ok(index > 0 && index < video.indexOf("mdat"), "the index comes first");
  assert.ok(video.includes("vide") && !video.includes("soun"), "a picture track and no sound track");
  const track = video.indexOf("avc1", index);
  assert.deepEqual([video.readUInt16BE(track + 28), video.readUInt16BE(track + 30)], [1280, 720]);
  assert.equal(poster.toString("latin1", 0, 4) + poster.toString("latin1", 8, 16), "RIFFWEBPVP8 ");
  const [width, height] = [poster.readUInt16LE(26) & 0x3fff, poster.readUInt16LE(28) & 0x3fff];
  assert.deepEqual([width, height, width * 9], [1472, 828, height * 16]);
});

const shapes = (sizes: readonly (readonly [number, number])[]): Promise<Shape[]> =>
  framed(ADDRESSES, [...ADDRESSES.keys()].flatMap((address) => sizes.map(([width, height]) => ({ address, width, height }))), `(frame) => {
  const { document: page, innerHeight: height } = frame.contentWindow;
  const box = (name) => page.querySelector(name).getBoundingClientRect().toJSON();
  return { address: frame.getAttribute("src"), height, footer: box("footer").top, rows: new Set([...page.querySelectorAll(".parts li")].map((part) => part.getBoundingClientRect().top)).size, boxes: ["h1", ".lead", ".ways", ".forges", "video", ".parts", ".count"].map((piece) => ({ piece, ...box(piece) })) };
}`);

const videoOf = ({ address, boxes }: Shape): Box => boxes.find(({ piece }) => piece === "video") ?? assert.fail(address);

function apart(shape: Shape): void {
  const { address, height, footer, boxes } = shape;
  const where = `${address} ${height} high`;
  for (const [rank, one] of boxes.entries()) {
    assert.ok(one.bottom > one.top && one.bottom <= footer, `${where}: ${one.piece} ends at ${one.bottom}, the footer starts at ${footer}`);
    for (const [next, other] of boxes.entries()) {
      const over = next > rank && one.left < other.right && other.left < one.right && one.top < other.bottom && other.top < one.bottom;
      assert.ok(!over, `${where}: ${one.piece} and ${other.piece} overlap`);
    }
  }
  const { left, top, right, bottom } = videoOf(shape);
  assert.ok(Math.abs((right - left) / (bottom - top) - 16 / 9) < 0.01, `${where}: the video has lost its shape`);
  assert.ok(bottom - top <= height, `${where}: the video is taller than the screen`);
}

test("the first screen of a computer holds the whole home page, and the footer starts right under it", async () => {
  const measures = await shapes(WHOLE);
  assert.equal(measures.length, WHOLE.length * HOMES.length);
  for (const shape of measures) {
    apart(shape);
    assert.ok(Math.abs(shape.footer - shape.height) < 1, `${shape.address}: the footer starts at ${shape.footer} on ${shape.height}`);
    const [title, video] = [shape.boxes[0] ?? assert.fail(shape.address), videoOf(shape)];
    assert.ok(video.left >= title.right, `${shape.address}: the video is beside the text`);
    assert.ok(video.right - video.left >= 0.8 * (title.right - title.left), `${shape.address}: the video fills its column`);
    assert.equal(shape.rows, 1, `${shape.address}: the three parts are side by side`);
  }
});

test("on a smaller screen the home page scrolls, whole and in the order of its reading", async () => {
  const measures = await shapes(SCROLLED);
  assert.equal(measures.length, SCROLLED.length * HOMES.length);
  for (const shape of measures) {
    apart(shape);
    assert.ok(shape.footer >= shape.height - 1);
    const tops = shape.boxes.map(({ top }) => top);
    if (videoOf(shape).left < (shape.boxes[0]?.right ?? 0)) assert.deepEqual(tops, tops.toSorted((one, other) => one - other), shape.address);
  }
});
