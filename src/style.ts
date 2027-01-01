import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

export const SHEETS = ["base", "frame", "content", "home", "project", "missing", "japanese"] as const;
export type Sheet = (typeof SHEETS)[number];

const read = (name: Sheet): string => readFileSync(new URL(`styles/${name}.css`, import.meta.url), "utf8").replaceAll(/\s+/g, " ").trim();
const RULES = Object.fromEntries(SHEETS.map((name) => [name, read(name)])) as Record<Sheet, string>;

export function styleOf(sheets: readonly Sheet[]): { policy: string; style: string } {
  const css = sheets.map((name) => RULES[name]).join(" ");
  const digest = createHash("sha256").update(css).digest("base64");
  const policy = `default-src 'none'; style-src 'sha256-${digest}'; img-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'`;
  return { policy, style: `<style>${css}</style>` };
}
