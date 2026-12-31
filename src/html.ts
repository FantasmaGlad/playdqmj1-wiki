import { escape } from "./escape.ts";

export const section = (title: string, content: string): string => `<section>\n<h2>${escape(title)}</h2>\n${content}\n</section>`;

export const terms = (rows: readonly (readonly [name: string, html: string])[]): string =>
  `<dl>\n${rows.map(([name, value]) => `<div><dt>${escape(name)}</dt><dd>${value}</dd></div>`).join("\n")}\n</dl>`;

export function table(heads: readonly string[], rows: readonly (readonly string[])[]): string {
  const body = rows.map(([first = "", ...cells]) => `<tr><th scope="row">${first}</th>${cells.map((cell) => `<td>${cell}</td>`).join("")}</tr>`);
  return `<table>
<thead><tr>${heads.map((head) => `<th scope="col">${escape(head)}</th>`).join("")}</tr></thead>
<tbody>
${body.join("\n")}
</tbody>
</table>`;
}
