import assert from "node:assert/strict";
import { test } from "node:test";

import { containerEnv, envFingerprint, missingSecrets } from "./config.js";

const PUBLIC = "https://queryable-chatbot.example.workers.dev";

test("LAB_PASSWORD is required unless LAB_LOGIN is off", () => {
  assert.deepEqual(missingSecrets({}), ["PERSONAL_AGENT_CLIENT_SECRET", "LAB_PASSWORD"]);
  assert.deepEqual(missingSecrets({ PERSONAL_AGENT_CLIENT_SECRET: "s" }), ["LAB_PASSWORD"]);
  assert.deepEqual(missingSecrets({ PERSONAL_AGENT_CLIENT_SECRET: "s", LAB_LOGIN: "off" }), []);
});

test("the container gets the Lab password, or the login switched off", () => {
  const withPassword = containerEnv({ PERSONAL_AGENT_CLIENT_SECRET: "s", LAB_PASSWORD: "p" }, PUBLIC);
  assert.equal(withPassword.CHAMPIONS_LAB_PASSWORD, "p");
  assert.equal(withPassword.CHAMPIONS_LAB_LOGIN, undefined);
  assert.equal(withPassword.CHAMPIONS_PUBLIC_URL, PUBLIC);
  assert.equal(withPassword.PERSONAL_AGENT_CLIENT_SECRET, "s");

  const open = containerEnv({ PERSONAL_AGENT_CLIENT_SECRET: "s", LAB_PASSWORD: "p", LAB_LOGIN: "off" }, PUBLIC);
  assert.equal(open.CHAMPIONS_LAB_LOGIN, "off");
  assert.equal(open.CHAMPIONS_LAB_PASSWORD, undefined);
});

test("the env fingerprint changes when the Lab settings change, without exposing secrets", async () => {
  const locked = await envFingerprint(containerEnv({ PERSONAL_AGENT_CLIENT_SECRET: "s", LAB_PASSWORD: "p" }, PUBLIC));
  const again = await envFingerprint(containerEnv({ PERSONAL_AGENT_CLIENT_SECRET: "s", LAB_PASSWORD: "p" }, PUBLIC));
  const open = await envFingerprint(containerEnv({ PERSONAL_AGENT_CLIENT_SECRET: "s", LAB_LOGIN: "off" }, PUBLIC));
  assert.equal(locked, again);
  assert.notEqual(locked, open);
  assert.match(locked, /^[0-9a-f]{64}$/);
});

test("the env fingerprint ignores the request-derived public URL", async () => {
  const env = { PERSONAL_AGENT_CLIENT_SECRET: "s", LAB_LOGIN: "off" };
  assert.equal(
    await envFingerprint(containerEnv(env, PUBLIC)),
    await envFingerprint(containerEnv(env, "https://abc123-queryable-chatbot.example.workers.dev")),
  );
});
