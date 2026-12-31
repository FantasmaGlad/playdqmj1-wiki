import { counted } from "./count.ts";
import { escape } from "./escape.ts";
import { renderFrame } from "./frame.ts";
import { DECOMPILATION, GAME, ROM_MAP } from "./links.ts";
import { DEFAULT_LOCALE, pathOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import type { Progress } from "./progress.ts";
import { siteName } from "./structured.ts";

export const HOME = { path: "/", changed: "2026-12-31", digest: "65a1ace6c09c3d15", counted: true } as const;

export function renderHome(locale: Locale, progress: Progress): string {
  const { title, description, heading, steps, decompilation, viewer, follow } = locale.home;
  const facts = locale === DEFAULT_LOCALE ? [siteName()] : [];
  const main = `<main id="content" class="home">
<h1>${escape(heading)}</h1>
<ol>
${steps.map(([name, text]) => `<li><b>${escape(name)}</b> ${escape(text)}</li>`).join("\n")}
</ol>
<p>${counted(locale, locale.home.count, progress)}</p>
<p class="ways"><a class="main" href="${ROM_MAP}${pathOf(locale)}">${escape(decompilation)}</a> <a href="${GAME}${pathOf(locale)}">${escape(viewer)}</a></p>
<p><a href="${DECOMPILATION}">${escape(follow)}</a></p>
</main>`;
  return renderFrame({ locale, path: HOME.path, title, description, facts, main });
}
