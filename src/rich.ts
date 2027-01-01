import { escape } from "./escape.ts";
import { TOPIC_LINKS } from "./links.ts";
import { pathOf } from "./locales/index.ts";
import type { Locale } from "./locales/text.ts";
import { TOPIC_NAMES } from "./locales/topics/text.ts";
import type { Progress } from "./progress.ts";
import { EUROPEAN_ROM } from "./rom.ts";

const amountIn = ({ lang }: Locale, value: number): string => new Intl.NumberFormat(lang).format(value);
const shareIn = ({ lang }: Locale, part: number, whole: number): string =>
  new Intl.NumberFormat(lang, { style: "percent", maximumSignificantDigits: 2, roundingMode: "trunc" }).format(part / whole);

function dayIn({ dates }: Locale, day: string): string {
  const text = new Intl.DateTimeFormat(dates, { dateStyle: "long", timeZone: "UTC" }).format(new Date(day));
  return `<time datetime="${day}">${dates === "fr-FR" ? text.replace(/^1 /, "1er ") : text}</time>`;
}

function hrefOf(locale: Locale, name: string): string {
  const topic = TOPIC_NAMES.find((each) => each === name);
  if (topic !== undefined) return pathOf(locale, `/${topic}/`);
  const link = Object.hasOwn(TOPIC_LINKS, name) ? TOPIC_LINKS[name as keyof typeof TOPIC_LINKS] : undefined;
  if (link === undefined) throw new Error(`no link is named ${name}`);
  return typeof link === "string" ? link : `${link.site}${pathOf(locale, link.path)}`;
}

export function rich(locale: Locale, sentence: string, { date, game, in_c, proven }: Progress): string {
  const values: Record<string, string> = {
    ...EUROPEAN_ROM,
    written: amountIn(locale, in_c.functions),
    functions: amountIn(locale, game.functions),
    proven: amountIn(locale, proven.functions),
    share: shareIn(locale, in_c.bytes, game.bytes),
    day: dayIn(locale, date),
  };
  return escape(sentence)
    .replaceAll(/\{(\d{4}-\d{2}-\d{2})\}/g, (_, day: string) => dayIn(locale, day))
    .replaceAll(/\{(\w+)\}/g, (whole, name: string) => values[name] ?? whole)
    .replaceAll(/\[([^\]]+)\]\((\w+)\)/g, (_, label: string, name: string) => `<a href="${hrefOf(locale, name)}">${label}</a>`)
    .replaceAll(/`([^`]+)`/g, "<code>$1</code>");
}
