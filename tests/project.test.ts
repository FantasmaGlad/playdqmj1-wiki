import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { LOCALES, pathOf, urlOf } from "../src/locales/index.ts";
import { REPOSITORIES } from "../src/locales/about/text.ts";
import { factsOf, leaves, mainOf, PROJECTS, unseen } from "./pages.ts";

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

test("the project names its author, its kind and where to install it, as the page does", () => {
  for (const { locale, html } of PROJECTS) {
    const { mainEntity } = factsOf(html)[1] as { mainEntity: Record<string, unknown> };
    assert.equal(mainEntity["@type"], "SoftwareApplication");
    assert.deepEqual(mainEntity["author"], { "@type": "Person", name: "FantasmaGlad", url: "https://github.com/FantasmaGlad" });
    assert.equal(mainEntity["applicationCategory"], locale.about.identity.kind[1]);
    assert.equal(mainEntity["downloadUrl"], `https://packages.dqmj1.wiki${pathOf(locale)}`);
  }
});

test("the page of the project shows the cover beside the facts of the game, with its size and its text", () => {
  const picture = readFileSync(new URL("../public/cover.webp", import.meta.url));
  const [width, height] = [picture.readUInt16LE(26) & 0x3fff, picture.readUInt16LE(28) & 0x3fff];
  for (const { locale, html } of PROJECTS) {
    assert.ok(mainOf(html).includes(`<div class="game">\n<img src="/cover.webp" width="${width}" height="${height}" alt="${locale.about.cover}">\n<dl>`), locale.lang);
    assert.ok(locale.about.cover.includes(locale.about.names.game), locale.lang);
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
      "https://github.com/FantasmaGlad",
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
