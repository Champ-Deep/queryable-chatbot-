// The Workers Builds config for the "queryable-chatbot" Worker must deploy the
// same app as wrangler.jsonc; only the Worker name and account may differ.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const load = (file) =>
  JSON.parse(
    readFileSync(new URL(`../${file}`, import.meta.url), "utf8")
      .split("\n")
      .filter((line) => !line.trim().startsWith("//"))
      .join("\n"),
  );

test("queryable-chatbot config targets the Builds Worker and account", () => {
  const cfg = load("wrangler.queryable-chatbot.jsonc");
  assert.equal(cfg.name, "queryable-chatbot");
  assert.equal(cfg.account_id, "ae03bce34fb2cd34756be0003196572f");
});

test("queryable-chatbot config matches wrangler.jsonc apart from name and account", () => {
  const { name: _a, account_id: _b, ...main } = load("wrangler.jsonc");
  const { name: _c, account_id: _d, ...builds } = load("wrangler.queryable-chatbot.jsonc");
  assert.deepEqual(builds, main);
});
