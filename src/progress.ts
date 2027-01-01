import { readFileSync } from "node:fs";
import { PROGRESS } from "./links.ts";

const LONGEST = 4096;
const WAIT = 20_000;
const CLAIMED_PROVEN = 526;

type Amount = { readonly functions: number; readonly bytes: number };
export type Progress = { readonly date: string; readonly game: Amount; readonly in_c: Amount; readonly proven: Amount };
export type Reading = { readonly text: string; readonly progress: Progress };

function admit(condition: boolean, cause: string): asserts condition {
  if (!condition) throw new Error(cause);
}

const isDay = (text: unknown): text is string => {
  const time = typeof text === "string" && /^\d{4}-\d{2}-\d{2}$/.test(text) ? Date.parse(text) : Number.NaN;
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(String(text));
};

export function readProgress(text: string): Progress {
  const { schema, date, game, in_c, proven } = JSON.parse(text) as Progress & { readonly schema: unknown };
  admit(schema === 1, `schema ${schema}, 1 expected`);
  admit(isDay(date), `${date} is not a day`);
  admit(date <= new Date().toISOString().slice(0, 10), `${date} is in the future`);
  for (const unit of ["functions", "bytes"] as const) {
    const counts = [0, proven?.[unit], in_c?.[unit], game?.[unit]];
    const rising = counts.every((count, rank) => Number.isSafeInteger(count) && Number(count) >= Number(counts[rank - 1] ?? 0));
    admit(rising && Number(counts[3]) > 0, `${unit}: ${counts.slice(1).join(", ")} proven, in C and in the game`);
  }
  return { date, game, in_c, proven };
}

export function requireClaims({ proven }: Progress): void {
  admit(proven.functions >= CLAIMED_PROVEN, `${proven.functions} functions proven, the pages are written for ${CLAIMED_PROVEN}: change their text first`);
}

async function download(source: string): Promise<string> {
  const response = await fetch(source, { redirect: "error", signal: AbortSignal.timeout(WAIT) });
  admit(response.ok && response.body !== null, `answers ${response.status}`);
  let text = "";
  for await (const part of response.body.pipeThrough(new TextDecoderStream())) {
    text += part;
    admit(text.length <= LONGEST, `more than ${LONGEST} characters`);
  }
  return text;
}

export async function loadProgress(source = PROGRESS): Promise<Reading> {
  try {
    const text = /^https?:/.test(source) ? await download(source) : readFileSync(source, "utf8");
    return { text, progress: readProgress(text) };
  } catch (error) {
    throw new Error(`${source}: ${String(error)}`, { cause: error });
  }
}
