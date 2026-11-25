// Secrets the deployment needs: `npx wrangler secret put <NAME>`.
// LAB_PASSWORD is optional: set it to put the Agent Lab behind a login
// (user "admin"); leave it unset and the Lab is open to anyone with the URL.
export const REQUIRED_SECRETS = ["PERSONAL_AGENT_CLIENT_SECRET"];

/** Names of required secrets missing from the Worker env. */
export function missingSecrets(env) {
  return REQUIRED_SECRETS.filter((name) => !env[name]);
}
