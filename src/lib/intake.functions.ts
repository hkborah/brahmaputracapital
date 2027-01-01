import { createServerFn } from "@tanstack/react-start";
import { getDb } from "./db.server";
import { computeMsmeTierScore, investorEoiSchema, msmeApplicationSchema } from "./intake.schemas";

const REF_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function generateRefId(prefix: "BC-MSME" | "BC-INV"): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  let suffix = "";
  for (const byte of bytes) {
    suffix += REF_ALPHABET[byte % REF_ALPHABET.length];
  }
  return `${prefix}-${suffix}`;
}

export const submitMsmeApplication = createServerFn({ method: "POST" })
  .validator((data: unknown) => msmeApplicationSchema.parse(data))
  .handler(async ({ data }) => {
    const tierScore = computeMsmeTierScore(data);
    const refId = generateRefId("BC-MSME");
    const submittedAt = new Date().toISOString();
    const db = await getDb();

    if (!db) {
      console.log(
        "[intake][dry-run] msme_application " +
          JSON.stringify({ refId, submittedAt, tierScore, payload: data }),
      );
      return { ok: true as const, refId, submittedAt, mode: "dry-run" as const };
    }

    try {
      await db.execute({
        sql: `INSERT INTO msme_applications (
        ref_id, funding_type, ticket_band, urgency, entity_type, sector, vintage,
        annual_turnover, profitability, existing_debt, collateral, gst_udyam_registered,
        company_name, city_state, use_of_funds, deck_url, contact_name, designation,
        phone_whatsapp, email, tier_score, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          refId,
          data.fundingType,
          data.ticketBand,
          data.urgency,
          data.entityType,
          data.sector,
          data.vintage,
          data.annualTurnover,
          data.profitability,
          data.existingDebt,
          data.collateral,
          data.gstUdyamRegistered ? 1 : 0,
          data.companyName,
          data.cityState,
          data.useOfFunds,
          data.deckUrl || null,
          data.contactName,
          data.designation,
          data.phoneWhatsApp,
          data.email,
          tierScore,
          submittedAt,
        ],
      });
    } catch (error) {
      console.error("[intake][msme] failed to save application", error);
      throw error;
    }

    return { ok: true as const, refId, submittedAt, mode: "live" as const };
  });

export const submitInvestorEoi = createServerFn({ method: "POST" })
  .validator((data: unknown) => investorEoiSchema.parse(data))
  .handler(async ({ data }) => {
    const refId = generateRefId("BC-INV");
    const submittedAt = new Date().toISOString();
    const db = await getDb();

    if (!db) {
      console.log(
        "[intake][dry-run] investor_eoi " + JSON.stringify({ refId, submittedAt, payload: data }),
      );
      return { ok: true as const, refId, submittedAt, mode: "dry-run" as const };
    }

    try {
      await db.execute({
        sql: `INSERT INTO investor_eois (
        ref_id, investor_category, asset_interests, allocation_band, horizon,
        preferred_channel, full_name, organization, phone_whatsapp, email, city,
        mandate_notes, compliance_accepted, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          refId,
          data.investorCategory,
          JSON.stringify(data.assetInterests),
          data.allocationBand,
          data.horizon,
          data.preferredChannel,
          data.fullName,
          data.organization || null,
          data.phoneWhatsApp,
          data.email,
          data.city,
          data.mandateNotes || null,
          data.complianceAccepted ? 1 : 0,
          submittedAt,
        ],
      });
    } catch (error) {
      console.error("[intake][investor] failed to save EOI", error);
      throw error;
    }

    return { ok: true as const, refId, submittedAt, mode: "live" as const };
  });
