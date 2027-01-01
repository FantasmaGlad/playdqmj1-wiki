import { escape } from "./escape.ts";
import { FAVICON } from "./favicon.ts";
import { renderFooter } from "./footer.ts";
import { PROJECT_PATH } from "./links.ts";
import { DEFAULT_LOCALE, LOCALES, pathOf, urlOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import { TOPIC_NAMES } from "./locales/topics/text.ts";
import { shareImage } from "./share.ts";
import { type Sheet, styleOf } from "./style.ts";

export type Frame = {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  facts: readonly string[];
  sheets: readonly Sheet[];
  main: string;
};

function alternates(path: string): string[] {
  const links = LOCALES.map((locale) => [locale.lang, urlOf(locale, path)]);
  return [...links, ["x-default", urlOf(DEFAULT_LOCALE, path)]].map(
    ([language, href]) => `<link rel="alternate" hreflang="${language}" href="${href}">`,
  );
}

function sharing({ locale, path, title, description }: Frame): string[] {
  const properties = [
    ["og:type", "website"],
    ["og:site_name", "PlayDQMJ1"],
    ["og:title", title],
    ["og:description", description],
    ["og:url", urlOf(locale, path)],
    ["og:locale", locale.territory],
    ...LOCALES.filter((other) => other !== locale).map((other) => ["og:locale:alternate", other.territory]),
  ];
  return properties.map(([name, value = ""]) => `<meta property="${name}" content="${escape(value)}">`);
}

const LANGUAGE_SHEETS: Readonly<Record<string, readonly Sheet[]>> = { ja: ["japanese"] };

function head(frame: Frame): string {
  const { locale, path, title, description, facts, sheets } = frame;
  const { policy, style } = styleOf(["base", "frame", ...sheets, ...(LANGUAGE_SHEETS[locale.lang] ?? [])]);
  return [
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<meta http-equiv="Content-Security-Policy" content="${policy}">`,
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<link rel="canonical" href="${urlOf(locale, path)}">`,
    ...alternates(path),
    ...FAVICON,
    ...sharing(frame),
    ...shareImage(locale),
    ...facts,
    style,
  ].join("\n");
}

function bar(locale: Locale, path: string): string {
  const { skip, nav, topics } = locale;
  const views = [...TOPIC_NAMES.map((name) => [`/${name}/`, topics[name].nav] as const), [PROJECT_PATH, nav.project] as const];
  const links = views.map(
    ([view, name]) => `<li><a href="${pathOf(locale, view)}"${view === path ? ' aria-current="page"' : ""}>${escape(name)}</a></li>`,
  );
  return `<a class="skip" href="#content">${escape(skip)}</a>
<header>
<nav aria-label="${escape(nav.label)}">
<p class="brand"><a href="${pathOf(locale)}"${path === "/" ? ' aria-current="page"' : ""}>PlayDQMJ1</a></p>
<ul>
${links.join("\n")}
</ul>
</nav>
</header>`;
}

export function renderFrame(frame: Frame): string {
  return `<!doctype html>
<html lang="${frame.locale.lang}">
<head>
${head(frame)}
</head>
<body>
<div class="screen">
${bar(frame.locale, frame.path)}
${frame.main}
</div>
${renderFooter(frame.locale, frame.path)}
</body>
</html>
`;
}
