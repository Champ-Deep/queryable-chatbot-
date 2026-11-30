// Worker secrets and vars, and the environment the container starts with.
// Secrets: `npx wrangler secret put <NAME>`. The plain var LAB_LOGIN = "off"
// opens the Agent Lab to anyone with the URL; then LAB_PASSWORD is not needed.
import { CHAMPIONS_PORT } from "./routes.js";

const labLoginOff = (env) => env.LAB_LOGIN === "off";

/** Names of required secrets missing from the Worker env. */
export function missingSecrets(env) {
  const required = ["PERSONAL_AGENT_CLIENT_SECRET"];
  if (!labLoginOff(env)) required.push("LAB_PASSWORD");
  return required.filter((name) => !env[name]);
}

/** Environment variables for the container's two agents. */
export function containerEnv(env, publicOrigin) {
  const vars = {
    CHAMPIONS_PUBLIC_URL: publicOrigin,
    CHAMPIONS_URL: `http://127.0.0.1:${CHAMPIONS_PORT}`,
    PERSONAL_AGENT_CLIENT_SECRET: env.PERSONAL_AGENT_CLIENT_SECRET,
  };
  if (labLoginOff(env)) vars.CHAMPIONS_LAB_LOGIN = "off";
  // Without a password (and login on) the hosted Agent Lab fails closed.
  else if (env.LAB_PASSWORD) vars.CHAMPIONS_LAB_PASSWORD = env.LAB_PASSWORD;
  return vars;
}
