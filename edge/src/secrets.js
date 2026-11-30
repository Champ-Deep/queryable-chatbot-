// Secrets the deployment needs: `npx wrangler secret put <NAME>`.
// LAB_PASSWORD is optional: set it to put the Agent Lab behind a login
// (user "admin"); leave it unset and the Lab is open to anyone with the URL.
// The plain var LAB_LOGIN = "off" overrides it and keeps the Lab open.
export const REQUIRED_SECRETS = ["PERSONAL_AGENT_CLIENT_SECRET"];

/** Names of required secrets missing from the Worker env. */
export function missingSecrets(env) {
  return REQUIRED_SECRETS.filter((name) => !env[name]);
}

/** Lab password, or undefined (Lab open) when unset or when the var LAB_LOGIN is "off". */
export function labPassword(env) {
  return env.LAB_LOGIN === "off" ? undefined : env.LAB_PASSWORD;
}
