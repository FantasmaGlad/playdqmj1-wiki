import { escape } from "./escape.ts";
import type { Locale } from "./locales/text.ts";
import type { Progress } from "./progress.ts";

export const amountIn = ({ lang }: Locale, value: number): string => new Intl.NumberFormat(lang).format(value);

function dayIn({ dates }: Locale, day: string): string {
  const text = new Intl.DateTimeFormat(dates, { dateStyle: "long", timeZone: "UTC" }).format(new Date(day));
  return `<time datetime="${day}">${dates === "fr-FR" ? text.replace(/^1 /, "1er ") : text}</time>`;
}

export const counted = (locale: Locale, sentence: string, { date, game, in_c }: Progress): string =>
  escape(sentence)
    .replace("{written}", amountIn(locale, in_c.functions))
    .replace("{functions}", amountIn(locale, game.functions))
    .replace("{day}", dayIn(locale, date));
