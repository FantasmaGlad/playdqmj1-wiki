import { escape } from "./escape.ts";
import { renderFrame } from "./frame.ts";
import { section, table, terms } from "./html.ts";
import type { Locale } from "./locales/text.ts";
import type { Section, TopicName } from "./locales/topics/text.ts";
import type { Progress } from "./progress.ts";
import { rich } from "./rich.ts";
import { breadcrumb, progressData, sourceCode } from "./structured.ts";

type Entry = { readonly name: TopicName; readonly path: string; readonly changed: string; readonly digest: string; readonly counted: boolean };

export const TOPICS: readonly Entry[] = [
  { name: "decompilation", path: "/decompilation/", changed: "2027-01-01", digest: "da07958b7a7f8826", counted: true },
  { name: "multiplayer", path: "/multiplayer/", changed: "2027-01-01", digest: "9e0a320f75715e90", counted: false },
  { name: "port", path: "/port/", changed: "2027-01-01", digest: "5285ba569e54d5ea", counted: false },
  { name: "formats", path: "/formats/", changed: "2027-01-01", digest: "689984993a8f1d17", counted: false },
];

function contentOf({ rows, table: grid, dataset, texts = [], commands }: Section, write: (text: string) => string): string {
  return [
    ...(rows === undefined ? [] : [terms(rows.map(([name, value]) => [name, write(value)]))]),
    ...(grid === undefined ? [] : [table(grid.heads, grid.rows.map((cells) => cells.map(write)))]),
    ...(dataset === undefined ? [] : [`<p>${escape(dataset)}</p>`]),
    ...texts.map((text) => `<p>${write(text)}</p>`),
    ...(commands === undefined ? [] : [`<pre tabindex="0"><code>${commands.map(escape).join("\n")}</code></pre>`]),
  ].join("\n");
}

export const renderTopic = ({ name, path }: Entry) => (locale: Locale, progress: Progress): string => {
  const { title, description, heading, lead, sections } = locale.topics[name];
  const main = `<main id="content">
<div>
<h1>${escape(heading)}</h1>
<p class="lead">${escape(lead)}</p>
</div>
${sections.map((each) => section(each.title, contentOf(each, (text) => rich(locale, text, progress)))).join("\n")}
</main>`;
  const facts = [breadcrumb(locale, path, heading), ...(name === "decompilation" ? [sourceCode(locale, path), progressData(locale, path, progress)] : [])];
  return renderFrame({ locale, path, title, description, facts, main });
};
