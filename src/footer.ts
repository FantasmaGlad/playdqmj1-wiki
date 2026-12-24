import { escape } from "./escape.ts";
import { CONTRIBUTING, COPY, GAME, MUSIC, PACKAGES, PROJECT_PATH, ROM_MAP, SECURITY, SOURCE } from "./links.ts";
import { LOCALES, pathOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";

type Link = readonly [href: string, label: string];

function column(title: string, items: readonly string[]): string {
  return `<div>
<h2>${escape(title)}</h2>
<ul>
${items.map((item) => `<li>${item}</li>`).join("\n")}
</ul>
</div>`;
}

const anchor = ([href, label]: Link): string => `<a href="${href}">${escape(label)}</a>`;

function language(other: Locale, current: Locale, path: string): string {
  const here = other === current ? ' aria-current="page"' : "";
  return `<a href="${pathOf(other, path)}" lang="${other.lang}" hreflang="${other.lang}"${here}>${escape(other.name)}</a>`;
}

export function renderFooter(locale: Locale, path: string): string {
  const { label, rights, game, project, languages } = locale.footer;
  const games: Link[] = [
    [`${GAME}${pathOf(locale)}`, game.play],
    [`${GAME}${pathOf(locale)}leaderboards`, game.leaderboards],
    [`${GAME}${pathOf(locale)}replays`, game.replays],
    [`${GAME}${pathOf(locale)}status`, game.status],
  ];
  const projects: Link[] = [
    [pathOf(locale, PROJECT_PATH), project.about],
    [SOURCE, project.source],
    [COPY, project.copy],
    [`${ROM_MAP}${pathOf(locale)}`, project.decompilation],
    [`${MUSIC}${pathOf(locale)}`, project.music],
    [`${PACKAGES}${pathOf(locale)}`, project.packages],
    [CONTRIBUTING, project.contribute],
    [`${SECURITY}${pathOf(locale)}`, project.report],
  ];
  return `<footer>
<nav class="columns" aria-label="${escape(label)}">
<div class="about">
<p class="brand">PlayDQMJ1</p>
<p class="rights">${escape(rights)}</p>
</div>
${column(game.title, games.map(anchor))}
${column(project.title, projects.map(anchor))}
${column(
  languages,
  LOCALES.map((other) => language(other, locale, path)),
)}
</nav>
</footer>`;
}
