import { createClient } from "@libsql/client/web";

// Edge-compatible libSQL client only (HTTP/Web entrypoint — never the Node
// native build). Lazily created so env vars are read at request time.
let db: ReturnType<typeof createClient> | undefined;

function readEnvVar(name: string): string | undefined {
  // Nitro + nodejs_compat normally exposes secrets on process.env.
  const fromProcess = typeof process !== "undefined" ? process.env?.[name] : undefined;
  if (fromProcess) return fromProcess;

  // Nitro's Cloudflare module handler sets globalThis.__env__ from the Worker
  // env on every request, so fall back to it when process.env does not carry
  // the binding.
  const cfEnv = (globalThis as { __env__?: Record<string, unknown> }).__env__;
  const fromCf = cfEnv?.[name];
  return typeof fromCf === "string" ? fromCf : undefined;
}

/**
 * Returns null when Turso is not configured; callers degrade to a logged
 * dry-run submission instead of crashing.
 */
export function getDb(): ReturnType<typeof createClient> | null {
  if (db) return db;

  const url = readEnvVar("TURSO_DATABASE_URL")?.trim();
  if (!url) return null;

  const authToken = readEnvVar("TURSO_AUTH_TOKEN")?.trim();
  db = authToken ? createClient({ url, authToken }) : createClient({ url });
  return db;
}
