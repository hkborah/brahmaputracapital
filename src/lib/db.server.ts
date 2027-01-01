import { createClient } from "@libsql/client/web";

// Edge-compatible libSQL client only (HTTP/Web entrypoint - never the Node
// native build). Lazily created so env vars are read at request time.
let db: ReturnType<typeof createClient> | undefined;
let schemaPromise: Promise<void> | undefined;

// Applied on first database use so a freshly created Turso database starts
// saving immediately without a manual migration step. Every statement is
// idempotent (IF NOT EXISTS).
const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS msme_applications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ref_id TEXT NOT NULL UNIQUE,
    funding_type TEXT NOT NULL,
    ticket_band TEXT NOT NULL,
    urgency TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    sector TEXT NOT NULL,
    vintage TEXT NOT NULL,
    annual_turnover TEXT NOT NULL,
    profitability TEXT NOT NULL,
    existing_debt TEXT NOT NULL,
    collateral TEXT NOT NULL,
    gst_udyam_registered INTEGER NOT NULL DEFAULT 0,
    company_name TEXT NOT NULL,
    city_state TEXT NOT NULL,
    use_of_funds TEXT NOT NULL,
    deck_url TEXT,
    contact_name TEXT NOT NULL,
    designation TEXT NOT NULL,
    phone_whatsapp TEXT NOT NULL,
    email TEXT NOT NULL,
    tier_score TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`,
  "CREATE INDEX IF NOT EXISTS idx_msme_applications_ref_id ON msme_applications (ref_id)",
  "CREATE INDEX IF NOT EXISTS idx_msme_applications_tier_score ON msme_applications (tier_score)",
  "CREATE INDEX IF NOT EXISTS idx_msme_applications_created_at ON msme_applications (created_at)",
  "CREATE INDEX IF NOT EXISTS idx_msme_applications_email ON msme_applications (email)",
  `CREATE TABLE IF NOT EXISTS investor_eois (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    ref_id TEXT NOT NULL UNIQUE,
    investor_category TEXT NOT NULL,
    asset_interests TEXT NOT NULL,
    allocation_band TEXT NOT NULL,
    horizon TEXT NOT NULL,
    preferred_channel TEXT NOT NULL,
    full_name TEXT NOT NULL,
    organization TEXT,
    phone_whatsapp TEXT NOT NULL,
    email TEXT NOT NULL,
    city TEXT NOT NULL,
    mandate_notes TEXT,
    compliance_accepted INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  )`,
  "CREATE INDEX IF NOT EXISTS idx_investor_eois_ref_id ON investor_eois (ref_id)",
  "CREATE INDEX IF NOT EXISTS idx_investor_eois_created_at ON investor_eois (created_at)",
  "CREATE INDEX IF NOT EXISTS idx_investor_eois_email ON investor_eois (email)",
];

export function readEnvVar(name: string): string | undefined {
  // Nitro + nodejs_compat normally exposes secrets on process.env. Guard in
  // case the runtime exposes a read-only or throwing env object.
  try {
    const fromProcess = typeof process !== "undefined" ? process.env?.[name] : undefined;
    if (fromProcess) return fromProcess;
  } catch {
    // fall through to Cloudflare runtime env
  }

  // Nitro's Cloudflare module handler sets globalThis.__env__ from the Worker
  // env on every request, so fall back to it when process.env does not carry
  // the binding.
  try {
    const cfEnv = (globalThis as { __env__?: Record<string, unknown> }).__env__;
    const fromCf = cfEnv?.[name];
    return typeof fromCf === "string" ? fromCf : undefined;
  } catch {
    return undefined;
  }
}

async function ensureSchema(client: ReturnType<typeof createClient>): Promise<void> {
  if (!schemaPromise) {
    schemaPromise = (async () => {
      for (const sql of SCHEMA_STATEMENTS) {
        try {
          await client.execute(sql);
        } catch (error) {
          console.error("[db] schema statement failed:", sql.slice(0, 80), error);
          throw error;
        }
      }
    })().catch((error) => {
      schemaPromise = undefined;
      throw error;
    });
  }
  await schemaPromise;
}

/**
 * Returns null when Turso is not configured; callers degrade to a logged
 * dry-run submission instead of crashing.
 */
export async function getDb(): Promise<ReturnType<typeof createClient> | null> {
  if (!db) {
    const url = readEnvVar("TURSO_DATABASE_URL")?.trim();
    if (!url) return null;

    const authToken = readEnvVar("TURSO_AUTH_TOKEN")?.trim();
    if (!authToken) {
      console.warn("[db] TURSO_DATABASE_URL is set but TURSO_AUTH_TOKEN is missing");
    }
    db = authToken ? createClient({ url, authToken }) : createClient({ url });
  }

  try {
    await ensureSchema(db);
  } catch (error) {
    console.error("[db] failed to ensure Turso schema", error);
    throw error;
  }
  return db;
}
