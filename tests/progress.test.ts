import assert from "node:assert/strict";
import type { ServerResponse } from "node:http";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { DEFAULT_LOCALE, LOCALES } from "../src/locales/index.ts";
import { dayOf, VIEWS } from "../src/pages.ts";
import { loadProgress, readProgress, requireClaims } from "../src/progress.ts";
import { rich } from "../src/rich.ts";
import { HOMES, mainOf, SAMPLE, SAMPLE_TEXT } from "./pages.ts";
import { serve } from "./serve.ts";

const changed = (change: object): string => JSON.stringify({ ...(JSON.parse(SAMPLE_TEXT) as object), ...change });

test("the published count is the one of the site of the decompilation, and a file is read when it is named", async ({ mock }) => {
  const asked = mock.method(globalThis, "fetch", () => Promise.resolve(new Response(SAMPLE_TEXT)));
  assert.deepEqual(await loadProgress(), { text: SAMPLE_TEXT, progress: SAMPLE });
  assert.deepEqual(asked.mock.calls.map(({ arguments: [source] }) => source), ["https://reverse.dqmj1.wiki/progress.json"]);
  assert.deepEqual(await loadProgress(fileURLToPath(new URL("progress.json", import.meta.url))), { text: SAMPLE_TEXT, progress: SAMPLE });
  assert.equal(asked.mock.callCount(), 1);
});

test("a source that is absent, silent or wrong is refused, with its address and the cause", async ({ mock }) => {
  const { timeout } = AbortSignal;
  const waits = mock.method(AbortSignal, "timeout", (wait: number) => timeout.call(AbortSignal, wait / 100));
  const cases: [name: string, cause: RegExp, answer: (response: ServerResponse, path: string) => void][] = [
    ["absent", /answers 404/, (response) => void response.writeHead(404).end(changed({}))],
    ["silent", /Timeout/, () => undefined],
    ["cut short", /Timeout/, (response) => void response.write(SAMPLE_TEXT.slice(0, 40))],
    ["moved", /fetch failed/, (response, path) => void response.writeHead(path === "/" ? 302 : 200, { location: "/elsewhere" }).end(changed({}))],
    ["a page", /SyntaxError/, (response) => void response.end("<!doctype html>")],
    ["too long", /more than 4096 characters/, (response) => void response.end(changed({ commit: "a".repeat(5000) }))],
    ["another schema", /schema 2, 1 expected/, (response) => void response.end(changed({ schema: 2 }))],
    ["no such day", /2026-02-30 is not a day/, (response) => void response.end(changed({ date: "2026-02-30" }))],
    ["markup in the day", /is not a day/, (response) => void response.end(changed({ date: "<b>2026-01-02</b>" }))],
    ["more in C than in the game", /functions: 12, 4322, 4321/, (response) => void response.end(changed({ in_c: { functions: 4322, bytes: 1 } }))],
    ["more proven than in C", /bytes: 45679, 45678, 98765/, (response) => void response.end(changed({ proven: { functions: 0, bytes: 45_679 } }))],
    ["a fraction", /functions: 0.5/, (response) => void response.end(changed({ proven: { functions: 0.5, bytes: 1 } }))],
    ["no game", /functions: 0, 0, 0/, (response) => void response.end(changed(Object.fromEntries(["game", "in_c", "proven"].map((name) => [name, { functions: 0, bytes: 0 }]))))],
    ["no count", /functions: , , /, (response) => void response.end('{"schema":1,"date":"2026-01-02"}')],
  ];
  for (const [name, cause, answer] of cases) {
    await serve((path, response) => answer(response, path), (origin) =>
      assert.rejects(loadProgress(origin), ({ message }: Error) => message.startsWith(`${origin}: `) && cause.test(message), name));
  }
  assert.deepEqual(waits.mock.calls.map(({ arguments: [wait] }) => wait), cases.map(() => 20_000));
  await assert.rejects(loadProgress("/absent.json"), /^Error: \/absent\.json: Error: ENOENT/);
});

test("a count of today is read, and one of tomorrow is refused", ({ mock }) => {
  mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-05-31T23:59:59Z") });
  assert.equal(readProgress(changed({ date: "2026-05-31" })).date, "2026-05-31");
  assert.throws(() => readProgress(changed({ date: "2026-06-01" })), /2026-06-01 is in the future/);
});

test("the count holds what the pages say: nearly every function of damage and effects is proven", () => {
  const counted = (functions: number): string => changed({ in_c: { functions: 1234, bytes: 45_678 }, proven: { functions, bytes: 345 } });
  assert.doesNotThrow(() => requireClaims(readProgress(counted(526))));
  assert.throws(() => requireClaims(readProgress(counted(525))), /^Error: 525 functions proven, the pages are written for 526: change their text first$/);
});

test("the home page gives the count in figures of its language, with its day", () => {
  const texts = HOMES.map(({ html }) => /<p class="count">(.+)<\/p>/.exec(mainOf(html))?.[1]?.replaceAll(/\s/g, " "));
  assert.deepEqual(texts, [
    'As of <time datetime="2026-01-02">2 January 2026</time>, 1,234 of the game’s 4,321 functions are written in C, or 46% of its code.',
    'Au <time datetime="2026-01-02">2 janvier 2026</time>, 1 234 des 4 321 fonctions du jeu sont écrites en C, soit 46 % de son code.',
    '<time datetime="2026-01-02">2026年1月2日</time>時点で、ゲームの関数 4,321 個のうち 1,234 個（コード全体の 46%）を C で書き終えています。',
  ]);
  assert.deepEqual(
    LOCALES.map((locale) => rich(locale, "{day}", { ...SAMPLE, date: "2027-01-01" })),
    ["1 January 2027", "1er janvier 2027", "2027年1月1日"].map((day) => `<time datetime="2027-01-01">${day}</time>`),
  );
});

test("a page that shows the count takes the day of the count, once it is the later one", () => {
  for (const view of VIEWS) {
    const later = { ...SAMPLE, date: "2099-01-01" };
    assert.equal(dayOf(view, SAMPLE), view.changed);
    assert.equal(dayOf(view, later), view.counted ? later.date : view.changed);
    assert.equal(view.render(DEFAULT_LOCALE, later).includes(`datetime="${later.date}"`), view.counted, view.path);
  }
});
