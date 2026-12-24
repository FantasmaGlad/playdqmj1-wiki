import { escape } from "./escape.ts";
import { renderFrame } from "./frame.ts";
import { COPY, GAME, SOURCE } from "./links.ts";
import { DEFAULT_LOCALE, pathOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import { CODEBERG, GITHUB } from "./logos.ts";
import { siteName } from "./structured.ts";

export const HOME = { path: "/", changed: "2026-12-24", digest: "45c3ffc1db91dcf5" } as const;

const forge = (name: string, href: string, logo: string): string =>
  `<li><a href="${href}" aria-label="${name}" title="${name}">${logo}</a></li>`;

export function renderHome(locale: Locale): string {
  const { title, description } = locale;
  const facts = locale === DEFAULT_LOCALE ? [siteName()] : [];
  const main = `<main>
<h1>PlayDQMJ1</h1>
<p class="lead">${escape(locale.lead)}</p>
<ul class="progress">
${locale.progress.map((line) => `<li>${escape(line)}</li>`).join("\n")}
</ul>
<a class="play" href="${GAME}${pathOf(locale)}">${escape(locale.play)}</a>
<ul class="code" aria-label="${escape(locale.code)}">
${forge("GitHub", SOURCE, GITHUB)}
${forge("Codeberg", COPY, CODEBERG)}
</ul>
</main>`;
  return renderFrame({ locale, path: HOME.path, title, description, facts, main });
}
