import { escape } from "./escape.ts";
import { renderFooter } from "./footer.ts";
import { COPY, GAME, SOURCE } from "./links.ts";
import { DEFAULT_LOCALE, LOCALES, pathOf, urlOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import { CODEBERG, GITHUB } from "./logos.ts";
import { shareImage } from "./share.ts";
import { siteName } from "./structured.ts";
import { POLICY, STYLE } from "./style.ts";

export const HOME = { path: "/", changed: "2026-12-24", digest: "f4c88649789e4c19" } as const;

function alternates(): string[] {
  const links = LOCALES.map((locale) => [locale.lang, urlOf(locale)]);
  return [...links, ["x-default", urlOf(DEFAULT_LOCALE)]].map(
    ([language, href]) => `<link rel="alternate" hreflang="${language}" href="${href}">`,
  );
}

function sharing(locale: Locale): string[] {
  const properties = [
    ["og:type", "website"],
    ["og:site_name", "PlayDQMJ1"],
    ["og:title", locale.title],
    ["og:description", locale.description],
    ["og:url", urlOf(locale)],
    ["og:locale", locale.territory],
    ...LOCALES.filter((other) => other !== locale).map((other) => ["og:locale:alternate", other.territory]),
  ];
  return properties.map(([name, value = ""]) => `<meta property="${name}" content="${escape(value)}">`);
}

function head(locale: Locale): string {
  return [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<meta http-equiv="Content-Security-Policy" content="${POLICY}">`,
    `<title>${escape(locale.title)}</title>`,
    `<meta name="description" content="${escape(locale.description)}">`,
    `<link rel="canonical" href="${urlOf(locale)}">`,
    ...alternates(),
    ...sharing(locale),
    ...shareImage(locale),
    ...(locale === DEFAULT_LOCALE ? [siteName()] : []),
    STYLE,
  ].join("\n");
}

const forge = (name: string, href: string, logo: string): string =>
  `<li><a href="${href}" aria-label="${name}" title="${name}">${logo}</a></li>`;

export function renderHome(locale: Locale): string {
  return `<!doctype html>
<html lang="${locale.lang}">
<head>
${head(locale)}
</head>
<body>
<main>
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
</main>
${renderFooter(locale, HOME.path)}
</body>
</html>
`;
}
