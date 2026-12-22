import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const wellKnown = new URL("../public/.well-known/", import.meta.url);
const ALPHABET = "ybndrfg8ejkmcpqxot1uwisza345h769";

function directoryName(mailbox: string): string {
  const bits = [...createHash("sha1").update(mailbox).digest()].map((byte) => byte.toString(2).padStart(8, "0")).join("");
  return (bits.match(/.{5}/g) ?? []).map((group) => ALPHABET[Number.parseInt(group, 2)]).join("");
}

test("a mail program finds the key of security@dqmj1.wiki under the name that the directory gives it", () => {
  assert.equal(directoryName("joe.doe"), "iy9q119eutrkn8s1mk4r39qejnbu3n5q");
  assert.deepEqual(readdirSync(new URL("openpgpkey/hu/", wellKnown)), [directoryName("security")]);
  assert.deepEqual(readdirSync(new URL("openpgpkey/", wellKnown)).sort(), ["hu", "policy"]);
});

test("security.txt names this site among its addresses", () => {
  const text = readFileSync(new URL("security.txt", wellKnown), "utf8");
  assert.match(text, /^Canonical: https:\/\/dqmj1\.wiki\/\.well-known\/security\.txt$/m);
});
