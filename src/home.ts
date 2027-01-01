import { escape } from "./escape.ts";
import { renderFrame } from "./frame.ts";
import { DECOMPILATION, DECOMPILATION_COPY, GAME } from "./links.ts";
import { DEFAULT_LOCALE, pathOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import { CODEBERG, GITHUB } from "./logos.ts";
import type { Progress } from "./progress.ts";
import { rich } from "./rich.ts";
import { siteName } from "./structured.ts";

export const HOME = { path: "/", changed: "2027-01-01", digest: "cb6843662ac46d5c", counted: true } as const;

const forge = (name: string, href: string, logo: string): string => `<li><a href="${href}" aria-label="${name}" title="${name}">${logo}</a></li>`;

function opening(locale: Locale): string {
  const { heading, lead, decompilation, viewer, code } = locale.home;
  return `<div class="opening">
<h1>${escape(heading)}</h1>
<p class="lead">${escape(lead)}</p>
<p class="ways"><a class="main" href="${pathOf(locale, "/decompilation/")}">${escape(decompilation)}</a> <a href="${GAME}${pathOf(locale)}">${escape(viewer)}</a></p>
<ul class="forges" aria-label="${escape(code)}">
${forge("GitHub", DECOMPILATION, GITHUB)}
${forge("Codeberg", DECOMPILATION_COPY, CODEBERG)}
</ul>
</div>`;
}

const film = (label: string): string =>
  `<video src="/viewer.mp4" poster="/viewer.webp" width="1280" height="720" controls muted loop playsinline preload="none" aria-label="${escape(label)}"></video>`;

const partsOf = (parts: Locale["home"]["parts"]): string =>
  `<ul class="parts">\n${parts.map(([name, text]) => `<li><b>${escape(name)}</b> ${escape(text)}</li>`).join("\n")}\n</ul>`;

export function renderHome(locale: Locale, progress: Progress): string {
  const { title, description, parts, video, count } = locale.home;
  const facts = locale === DEFAULT_LOCALE ? [siteName()] : [];
  const main = `<main id="content" class="home">
${opening(locale)}
${film(video)}
${partsOf(parts)}
<p class="count">${rich(locale, count, progress)}</p>
</main>`;
  return renderFrame({ locale, path: HOME.path, title, description, facts, sheets: ["home"], main });
}
