import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";

const ANSWERING = `import { readFileSync } from "node:fs";
globalThis.fetch = (address) => Promise.resolve(new Response(address === process.env.ANSWERED ? readFileSync(process.env.ANSWER) : ""));`;
export const ANSWERING_MODULE = `data:text/javascript,${encodeURIComponent(ANSWERING)}`;

export async function serve<T>(answer: (path: string, response: ServerResponse) => void, use: (origin: string) => Promise<T>): Promise<T> {
  const server = createServer((request: IncomingMessage, response: ServerResponse) => answer(request.url ?? "/", response));
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  try {
    return await use(`http://127.0.0.1:${(server.address() as AddressInfo).port}`);
  } finally {
    server.closeAllConnections();
    server.close();
  }
}
