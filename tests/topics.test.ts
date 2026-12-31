import assert from "node:assert/strict";
import { test } from "node:test";
import { TOPIC_LINKS } from "../src/links.ts";
import { DEFAULT_LOCALE, LOCALES, pathOf, urlOf } from "../src/locales/index.ts";
import type { Locale } from "../src/locales/text.ts";
import { TOPIC_NAMES, type TopicName } from "../src/locales/topics/text.ts";
import { rich } from "../src/rich.ts";
import { factsOf, mainOf, PAGES, plain, SAMPLE, unseen } from "./pages.ts";

const htmlOf = (locale: Locale, name: TopicName): string => PAGES.find((page) => page.locale === locale && page.path === `/${name}/`)?.html ?? assert.fail(name);
const linksIn = (locale: Locale, name: TopicName): string[] => [...JSON.stringify(locale.topics[name]).matchAll(/\]\((\w+)\)/g)].map(([, link = ""]) => link).sort();

test("each topic has the same links in every language, leads to another topic, and no link is left unused", () => {
  const used = new Set<string>();
  for (const name of TOPIC_NAMES) {
    const links = linksIn(DEFAULT_LOCALE, name);
    for (const locale of LOCALES) assert.deepEqual(linksIn(locale, name), links, `${locale.lang} ${name}`);
    assert.ok(links.some((link) => link !== name && (TOPIC_NAMES as readonly string[]).includes(link)), name);
    for (const link of links) used.add(link);
  }
  assert.deepEqual([...used].filter((link) => !(TOPIC_NAMES as readonly string[]).includes(link)).sort(), Object.keys(TOPIC_LINKS).sort());
});

test("a sentence becomes a paragraph with its links, its day, its numbers and its commands, and nothing else", () => {
  const [, fr = DEFAULT_LOCALE] = LOCALES;
  assert.equal(rich(fr, "Le [score](status) & le [portage](port), <b>, le {2027-01-01} : `make check`.", SAMPLE), 'Le <a href="https://play.dqmj1.wiki/fr/status">score</a> &amp; le <a href="/fr/port/">portage</a>, &lt;b&gt;, le <time datetime="2027-01-01">1er janvier 2027</time> : <code>make check</code>.');
  assert.equal(rich(DEFAULT_LOCALE, "{written} of {functions}, {share}, {proven}, {day}", SAMPLE), '1,234 of 4,321, 46%, 12, <time datetime="2026-01-02">2 January 2026</time>');
  assert.throws(() => rich(DEFAULT_LOCALE, "[a](toString)", SAMPLE), /no link is named toString/);
  for (const { path, html } of PAGES) assert.doesNotMatch(plain(mainOf(html)), /\]\(|\{\w|`/, path);
});

test("a topic shows each text of its language", () => {
  for (const locale of LOCALES) {
    for (const name of TOPIC_NAMES) {
      const { heading, lead, sections } = locale.topics[name];
      const main = mainOf(htmlOf(locale, name));
      assert.ok(main.includes(`<h1>${heading}</h1>\n<p class="lead">${lead}</p>`), name);
      assert.deepEqual([...main.matchAll(/<h2>([^<]+)<\/h2>/g)].map(([, title]) => title), sections.map(({ title }) => title));
      for (const { rows = [], table, texts = [], commands = [] } of sections) {
        for (const [term, value] of rows) assert.ok(main.includes(`<div><dt>${term}</dt><dd>${rich(locale, value, SAMPLE)}</dd></div>`), term);
        for (const cells of table?.rows ?? []) assert.ok(cells.every((cell) => main.includes(`>${rich(locale, cell, SAMPLE)}</`)), cells[0]);
        for (const text of texts) assert.ok(main.includes(`<p>${rich(locale, text, SAMPLE)}</p>`), text);
        assert.ok(main.includes(commands.join("\n")));
      }
    }
  }
});

test("the port gives the state of the game in the words of every site", () => {
  const bare = (text: string): string => text.replaceAll(/[\s:：]/g, "");
  for (const locale of LOCALES) {
    const rows = locale.topics.port.sections[0]?.rows ?? [];
    assert.deepEqual(rows.slice(0, 3).map((row) => bare(row.join(""))), locale.progress.map(bare));
  }
});

test("the structured data of the decompilation says nothing that the page does not show", () => {
  for (const locale of LOCALES) {
    const html = htmlOf(locale, "decompilation");
    const [trail, facts, ...others] = factsOf(html);
    assert.ok(trail !== undefined && facts !== undefined && others.length === 0);
    assert.equal((facts as Record<string, unknown>)["@type"], "SoftwareSourceCode");
    assert.deepEqual(unseen(facts, html), [], locale.lang);
  }
});

test("each page under the home page has its trail, and none pretends to answer questions", () => {
  for (const { locale, path, html } of PAGES) {
    const trails = factsOf(html).filter((fact) => (fact as Record<string, unknown>)["@type"] === "BreadcrumbList") as { itemListElement: { position: number; name: string; item: string }[] }[];
    assert.deepEqual(trails.map(({ itemListElement }) => itemListElement.map(({ position, name, item }) => [position, name, item])), path === "/" ? [] : [[[1, "PlayDQMJ1", urlOf(locale)], [2, /<h1>([^<]+)</.exec(html)?.[1], urlOf(locale, path)]]], pathOf(locale, path));
    assert.doesNotMatch(html, /FAQPage|"Question"|[?？]\s*<\/(?:h1|h2|title)>/);
  }
});
