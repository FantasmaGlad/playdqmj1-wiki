import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("style.css", import.meta.url), "utf8").replaceAll(/\s+/g, " ").trim();
const digest = createHash("sha256").update(css).digest("base64");

export const POLICY = `default-src 'none'; style-src 'sha256-${digest}'; img-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'`;
export const STYLE = `<style>${css}</style>`;
