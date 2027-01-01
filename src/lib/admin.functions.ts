import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getDb, readEnvVar } from "./db.server";

const adminAccessSchema = z.object({ password: z.string().min(1, "Password is required") });

export type AdminRow = Record<string, string | number | null>;

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) {
    diff |= a.charCodeAt(index) ^ b.charCodeAt(index);
  }
  return diff === 0;
}

function toAdminRows(rows: unknown[]): AdminRow[] {
  return rows.map((row) => {
    const plain: AdminRow = {};
    for (const [key, value] of Object.entries(row as Record<string, unknown>)) {
      if (value === null || value === undefined) {
        plain[key] = null;
      } else if (typeof value === "string" || typeof value === "number") {
        plain[key] = value;
      } else if (typeof value === "boolean") {
        plain[key] = value ? 1 : 0;
      } else if (typeof value === "bigint") {
        plain[key] = value.toString();
      } else {
        plain[key] = String(value);
      }
    }
    return plain;
  });
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export const getAdminDashboard = createServerFn({ method: "POST" })
  .validator((data: unknown) => adminAccessSchema.parse(data))
  .handler(async ({ data }) => {
    const expected = readEnvVar("ADMIN_PASSWORD")?.trim();
    if (!expected) {
      return {
        ok: false as const,
        error: "Admin is not configured. Set ADMIN_PASSWORD in the Worker environment.",
      };
    }
    if (!safeEqual(data.password, expected)) {
      return { ok: false as const, error: "Invalid admin password." };
    }

    try {
      const db = await getDb();
      if (!db) {
        return {
          ok: false as const,
          error:
            "Database is not configured. Set TURSO_DATABASE_URL and TURSO_AUTH_TOKEN in the Worker environment.",
        };
      }

      const [msmeResult, eoiResult, msmeCountResult, eoiCountResult] = await Promise.all([
        db.execute("SELECT * FROM msme_applications ORDER BY created_at DESC LIMIT 500"),
        db.execute("SELECT * FROM investor_eois ORDER BY created_at DESC LIMIT 500"),
        db.execute("SELECT COUNT(*) AS count FROM msme_applications"),
        db.execute("SELECT COUNT(*) AS count FROM investor_eois"),
      ]);

      const msmeApplications = toAdminRows(msmeResult.rows);
      const investorEois = toAdminRows(eoiResult.rows);
      const msmeCount = Number(msmeCountResult.rows[0]?.count ?? msmeApplications.length);
      const eoiCount = Number(eoiCountResult.rows[0]?.count ?? investorEois.length);

      return {
        ok: true as const,
        msmeApplications,
        investorEois,
        counts: { msmeApplications: msmeCount, investorEois: eoiCount },
      };
    } catch (error) {
      console.error("[admin] failed to read database", error);
      return {
        ok: false as const,
        error: "Could not read the database: " + errorMessage(error),
      };
    }
  });
