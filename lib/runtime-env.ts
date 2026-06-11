import { env } from "cloudflare:workers";

export type RuntimeEnv = {
  OPENAI_API_KEY?: string;
  OPENAI_MODEL?: string;
};

export const DEFAULT_OPENAI_MODEL = "gpt-5.2";

export function getRuntimeEnv() {
  return env as RuntimeEnv;
}
