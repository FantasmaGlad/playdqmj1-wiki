import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { promisify } from "node:util";
import { serve } from "./serve.ts";

export type Frame = { readonly address: string; readonly width: number; readonly height: number };

export async function framed<Answer>(pages: ReadonlyMap<string, string>, frames: readonly Frame[], read: string): Promise<Answer[]> {
  const views = frames.map(({ address, width, height }) => `<iframe src="${address}" width="${width}" height="${height}"></iframe>`).join("");
  const script = `onload = () => { document.body.textContent = JSON.stringify([...document.querySelectorAll("iframe")].map(${read})); };`;
  const ruler = `<!doctype html><meta charset="utf-8"><style>iframe { border: 0; }</style><body>${views}<script>${script}</script>`;
  const folder = mkdtempSync("/tmp/wiki-layout-");
  const options = ["--headless=new", "--disable-gpu", "--hide-scrollbars", `--user-data-dir=${folder}`, "--dump-dom"];
  try {
    return await serve(
      (path, response) => void response.writeHead(200, { "content-type": "text/html; charset=utf-8" }).end(path === "/ruler" ? ruler : pages.get(path)),
      async (origin) => {
        const { stdout } = await promisify(execFile)(process.env["CHROME"] ?? "google-chrome", [...options, `${origin}/ruler`], { timeout: 120_000, maxBuffer: 16 * 1024 * 1024 });
        return JSON.parse(/<body>(\[.*\])<\/body>/s.exec(stdout)?.[1] ?? assert.fail(stdout.slice(0, 500))) as Answer[];
      },
    );
  } finally {
    rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  }
}
