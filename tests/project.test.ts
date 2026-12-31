import assert from "node:assert/strict";
import { test } from "node:test";
import { LOCALES, pathOf, urlOf } from "../src/locales/index.ts";
import { REPOSITORIES } from "../src/locales/about/text.ts";
import { SITE } from "../src/links.ts";
import { mainOf, PROJECTS } from "./pages.ts";

const plain = (html: string): string =>
  html.replaceAll(/<[^>]+>/g, " ").replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&amp;", "&");
const factsOf = (html: string): object[] => [...html.matchAll(/<script type="application\/ld\+json">([^<]+)</g)].map(([, text = ""]) => JSON.parse(text) as object);
const leaves = (value: unknown): [string, string][] =>
  Object.entries(value as object).flatMap(([key, item]): [string, string][] => (typeof item === "string" ? [[key, item]] : leaves(item).map(([name, text]) => [Array.isArray(value) ? key : name.replace(/^\d+$/, key), text])));

function unseen(facts: object, html: string): string[] {
  const shown = plain(html.slice(html.indexOf("<body>")));
  const links = [...html.matchAll(/<(?:a|link) [^>]*href="([^"]+)"/g)].map(([, href = ""]) => href);
  return leaves(facts)
    .filter(([key]) => !["@context", "@type", "inLanguage"].includes(key))
    .filter(([, text]) => (text.startsWith("https://") ? !links.includes(text) && !links.includes(text.replace(SITE, "")) : !shown.includes(text)))
    .map(([, text]) => text);
}

test("the structured data of the project says nothing that the page does not show", () => {
  assert.equal(PROJECTS.length, LOCALES.length);
  for (const { locale, html } of PROJECTS) {
    const [trail, facts, ...others] = factsOf(html);
    assert.ok(trail !== undefined && facts !== undefined && others.length === 0);
    assert.deepEqual(trail, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["PlayDQMJ1", "/"], [locale.about.heading, "/project/"]].map(([name, path], rank) => ({ "@type": "ListItem", position: rank + 1, name, item: urlOf(locale, path) })) });
    assert.ok(leaves(facts).length > 10);
    assert.deepEqual(unseen(facts, html), [], locale.lang);
    assert.deepEqual(unseen({ ...facts, award: "Game of the year" }, html), ["Game of the year"]);
    assert.deepEqual(unseen({ ...facts, sameAs: "https://example.org/" }, html), ["https://example.org/"]);
  }
});

test("the page of the project gives the state of the game in the words of every site", () => {
  for (const { locale, html } of PROJECTS) {
    const lines = (page: string): string[] => [...mainOf(page).matchAll(/<li>([^<]+)<\/li>/g)].map(([, line = ""]) => line);
    assert.deepEqual(lines(html), locale.progress);
  }
});

test("the page of the project leads to the five other sites, to each repository and to the license", () => {
  for (const { locale, html } of PROJECTS) {
    const targets = [...mainOf(html).matchAll(/<a href="([^"]+)">/g)].map(([, href]) => href);
    const site = (name: string): string => `https://${name}.dqmj1.wiki${pathOf(locale)}`;
    assert.deepEqual(targets, [
      "https://github.com/FantasmaGlad/playdqmj1-client/blob/main/LICENSE",
      ...["play", "music", "reverse", "packages", "security"].map(site),
      ...REPOSITORIES.map((name) => `https://github.com/FantasmaGlad/${name}`),
      site("security"),
      site("packages"),
      "https://github.com/FantasmaGlad/playdqmj1-wiki/issues/new/choose",
    ]);
    assert.ok(mainOf(html).includes(`<p>${locale.footer.rights}</p>`));
  }
});
