import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, test } from "node:test";
import { pathOf } from "../src/locales/index.ts";
import { PAGES, SAMPLE_TEXT } from "./pages.ts";

const SITE = "files/dqmj1.wiki";
const SECURITY = "files/security.dqmj1.wiki";
const CONTACT = ".well-known/security.txt";
const [KEY = ""] = readdirSync("public/.well-known/openpgpkey/hu");
const HEADERS = ["strict-transport-security: max-age=31536000", "x-content-type-options: nosniff", "content-security-policy: frame-ancestors 'none'"];
const HOSTS = ["http://dqmj1.wiki/", "https://www.dqmj1.wiki/", "http://www.dqmj1.wiki/"];
const LINK = "https://github.com/FantasmaGlad/playdqmj1-decomp";
const CURL = `#!/usr/bin/env bash
set -euo pipefail
while [ "$#" -gt 0 ]; do
  case $1 in
    -o | --output) out=$2; shift ;;
    --dump-header) headers=$2; shift ;;
    --write-out) format=$2; shift ;;
    --retry | --max-time | --proto) shift ;;
    --fail) strict=1 ;;
    http://* | https://*) url=$1 ;;
  esac
  shift
done
name=\${url//\\//_}
file=$SERVED/files/\${url#*://}
[ "\${file%/}" = "$file" ] || file=\${file}index.html
status=200
[ -f "$file" ] || [[ "$url" != https://dqmj1.wiki/* ]] || status=404
[ ! -f "$SERVED/status/$name" ] || status=$(< "$SERVED/status/$name")
if [ "\${strict:-}" ]; then
  [ "$status" -lt 400 ] || { echo "curl: (22) The requested URL returned error: $status" >&2 && exit 22; }
  cat "$file" > "\${out:-/dev/stdout}"
fi
[ -z "\${headers:-}" ] || cp "$SERVED/headers" "$headers"
case \${format:-} in
  '%{url_effective}') cat "$SERVED/target/$name" ;;
  '%{http_code}') printf '%s' "$status" ;;
esac
`;
const GPG = `#!/usr/bin/env bash
set -euo pipefail
[[ " $* " = *" --locate-keys "* ]] || exec "$GPG" "$@"
[ -f "$SERVED/directory" ] || { echo "gpg: error retrieving the key" >&2 && exit 2; }
`;

const work = mkdtempSync(join(tmpdir(), "published-"));
after(() => rmSync(work, { recursive: true, force: true }));
const [copy, served, tools] = [join(work, "copy"), join(work, "served"), join(work, "tools")];
const gpg = execFileSync("bash", ["-c", "command -v gpg"], { encoding: "utf8" }).trim();
const armored = (content: string | Buffer): string => execFileSync(gpg, ["--enarmor"], { input: content, encoding: "utf8", stdio: ["pipe", "pipe", "ignore"] });
const flat = (address: string): string => address.replaceAll("/", "_");

function write(path: string, content: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
}

function prepare(): void {
  for (const path of ["package.json", "public", "src", "scripts/check-published.sh", "tests/progress.json"]) cpSync(path, join(copy, path), { recursive: true });
  execFileSync("node", [join(copy, "src/build.ts"), "--source", join(copy, "tests/progress.json")]);
  cpSync(join(copy, "dist"), join(served, SITE), { recursive: true });
  cpSync(join("public", CONTACT), join(served, SECURITY, CONTACT));
  write(join(served, SECURITY, "security.asc"), armored(readFileSync(join("public/.well-known/openpgpkey/hu", KEY))));
  write(join(served, "headers"), `${HEADERS.join("\r\n")}\r\n\r\n`);
  write(join(served, "directory"), "");
  for (const host of HOSTS) write(join(served, "target", flat(host)), "https://dqmj1.wiki/");
  for (const [name, text] of [["curl", CURL], ["gpg", GPG]] as const) {
    write(join(tools, name), text);
    chmodSync(join(tools, name), 0o755);
  }
}
prepare();

function check(): { status: number | null; output: string } {
  const answer = `globalThis.fetch = (address) => Promise.resolve(new Response(address === "https://dqmj1.wiki/progress.json" ? ${JSON.stringify(SAMPLE_TEXT)} : ""));`;
  const env = { ...process.env, LC_ALL: "C", PATH: `${tools}:${process.env["PATH"]}`, SERVED: served, GPG: gpg, NODE_OPTIONS: `--import=data:text/javascript,${encodeURIComponent(answer)}` };
  const { status, stdout, stderr } = spawnSync("bash", [join(copy, "scripts/check-published.sh")], { env, encoding: "utf8" });
  return { status, output: `${stdout}${stderr}`.trim() };
}

function refused(path: string, content: string | null, status: number, cause: string): void {
  const kept = join(work, "kept");
  const existed = existsSync(path);
  if (existed) renameSync(path, kept);
  if (content !== null) write(path, content);
  const found = check();
  rmSync(path, { recursive: true, force: true });
  if (existed) renameSync(kept, path);
  assert.deepEqual([found.status, found.output.split("\n").at(-1)?.includes(cause)], [status, true], `${path}: ${found.status}, ${found.output.slice(-300)}`);
}

test("the site of the repository passes, with each of its pages and every link", () => {
  const { status, output } = check();
  assert.equal(status, 0, output);
  const pages = [...output.matchAll(/^(\S+) is the page of the repository, with its headers$/gm)].map(([, address]) => address);
  assert.deepEqual(pages, PAGES.map(({ locale, path }) => `https://dqmj1.wiki${pathOf(locale, path)}`));
  assert.ok(output.endsWith("\nevery link answers"));
});

test("a file or a page that is not the one of the repository is refused", () => {
  const images = readdirSync("public/share").map((name) => `share/${name}`);
  const files = [CONTACT, `.well-known/openpgpkey/hu/${KEY}`, "robots.txt", "sitemap.xml", "favicon.ico", "icon.png", "cover.webp", "viewer.mp4", "viewer.webp", "progress.json", ...images];
  for (const file of [...files, "index.html", "ja/project/index.html"]) refused(join(served, SITE, file), "altered\n", 1, `${copy}/dist/${file} differ: `);
  for (const file of ["viewer.mp4", "fr/index.html"]) refused(join(served, SITE, file), null, 22, "returned error: 404");
  refused(join(copy, "public/share"), null, 1, "share': No such file or directory");
});

test("a key or a contact that the site of security does not give is refused", () => {
  refused(join(served, SECURITY, CONTACT), "altered\n", 1, `${copy}/public/${CONTACT} differ: `);
  refused(join(served, SECURITY, "security.asc"), armored("altered"), 1, `${copy}/public/.well-known/openpgpkey/hu/${KEY} differ: `);
  refused(join(served, "directory"), null, 2, "gpg: error retrieving the key");
});

test("a page without one of its headers is refused", () => {
  for (const [header, asked] of [[0, "strict-transport-security: max-age="], [1, HEADERS[1]], [2, HEADERS[2]]] as const) {
    refused(join(served, "headers"), `${HEADERS.toSpliced(header, 1).join("\r\n")}\r\n\r\n`, 1, `https://dqmj1.wiki/ has no header ${asked}`);
  }
});

test("the headers of an answer that failed before the last one do not count", () => {
  const answers = (last: readonly string[]): string => [["HTTP/2 503", ...HEADERS], ["HTTP/2 200", ...last]].map((lines) => `${lines.join("\r\n")}\r\n\r\n`).join("");
  for (const [header, asked] of [[0, "strict-transport-security: max-age="], [1, HEADERS[1]], [2, HEADERS[2]]] as const) {
    refused(join(served, "headers"), answers(HEADERS.toSpliced(header, 1)), 1, `https://dqmj1.wiki/ has no header ${asked}`);
  }
});

test("an absent address that answers, another address that leads elsewhere and a dead link are refused", () => {
  refused(join(served, SITE, "absent"), "", 1, "an absent address answers 200");
  for (const host of HOSTS) refused(join(served, "target", flat(host)), "https://example.org/", 1, `${host} leads to https://example.org/`);
  for (const answer of ["000", "199", "400", "404"]) refused(join(served, "status", flat(LINK)), answer, 1, `${LINK} answers ${answer}`);
});
