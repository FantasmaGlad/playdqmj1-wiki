import { escape } from "./escape.ts";
import { FAVICON } from "./favicon.ts";
import { DEFAULT_LOCALE, LOCALES, pathOf } from "./locales/index.ts";
import { styleOf } from "./style.ts";

export function renderMissing(): string {
  const { policy, style } = styleOf(["base", "frame", "missing"]);
  const languages = LOCALES.map(
    (locale) => `<p lang="${locale.lang}">${escape(locale.missing)} <a href="${pathOf(locale)}">PlayDQMJ1</a></p>`,
  );
  return `<!doctype html>
<html lang="${DEFAULT_LOCALE.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${policy}">
<meta name="robots" content="noindex">
<title>404 | PlayDQMJ1</title>
${FAVICON.join("\n")}
${style}
</head>
<body>
<div class="screen">
<main>
<h1>404</h1>
<div class="absent">
${languages.join("\n")}
</div>
</main>
</div>
</body>
</html>
`;
}
