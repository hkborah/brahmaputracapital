import { z } from "zod";

// Shared option lists — used by both the forms and the server validators.
export const FUNDING_TYPES = [
  "Working Capital",
  "Term Loan / CapEx",
  "Structured / Mezzanine Debt",
  "Private Growth Capital",
  "Debt Refinancing",
] as const;

export const TICKET_BANDS = ["₹50L–₹2Cr", "₹2Cr–₹5Cr", "₹5Cr–₹15Cr", "₹15Cr+"] as const;

export const URGENCY_OPTIONS = ["Immediate (<30 days)", "1–3 Months", "3–6 Months"] as const;

export const ENTITY_TYPES = [
  "Private Limited",
  "LLP",
  "Partnership",
  "Proprietorship",
  "Public Limited",
] as const;

export const MSME_SECTORS = [
  "Manufacturing",
  "Agri & Food Processing",
  "Logistics & Infra",
  "Healthcare",
  "Tech & Services",
  "Trading & Distribution",
  "Other",
] as const;

export const VINTAGE_BANDS = ["<2 Years", "2–5 Years", "5–10 Years", "10+ Years"] as const;

export const ANNUAL_TURNOVER_BANDS = ["<₹5Cr", "₹5Cr–₹25Cr", "₹25Cr–₹100Cr", "₹100Cr+"] as const;

export const PROFITABILITY_PROFILES = [
  "EBITDA Positive (2+ yrs)",
  "EBITDA Positive (Current FY)",
  "Breakeven",
  "Pre-Profit",
] as const;

export const EXISTING_DEBT_BANDS = ["None", "Under ₹2Cr", "₹2Cr–₹10Cr", "₹10Cr+"] as const;

export const COLLATERAL_TYPES = [
  "Immovable Property",
  "Plant & Machinery",
  "Cash-Flow / Receivables",
  "Discuss Offline",
] as const;

export const INVESTOR_CATEGORIES = [
  "HNI / Ultra-HNI",
  "Family Office",
  "Corporate Treasury",
  "Institutional / Fund",
  "NRI",
] as const;

export const ASSET_INTERESTS = [
  "MSME Private Credit / Debt",
  "Direct Operating Business Equity",
  "Structured Credit / Real Assets",
  "Co-Investment Syndicates",
] as const;

export const ALLOCATION_BANDS = ["₹25L–₹1Cr", "₹1Cr–₹5Cr", "₹5Cr–₹25Cr", "₹25Cr+"] as const;

export const INVESTMENT_HORIZONS = [
  "Short-Term (6–18 Months)",
  "Medium-Term (2–4 Years)",
  "Long-Term (5+ Years)",
] as const;

export const PREFERRED_CHANNELS = [
  "Direct Partner Call",
  "In-Person Desk Briefing",
  "Private Mandate Note via Email",
] as const;

const phoneSchema = z
  .string()
  .trim()
  .min(8, "Enter a valid phone number")
  .max(20, "Phone number is too long")
  .regex(/^[0-9+\-()\s]+$/, "Enter a valid phone number");

const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter an email address")
  .email("Enter a valid email")
  .max(254, "Email is too long");

export const msmeApplicationSchema = z.object({
  fundingType: z.enum(FUNDING_TYPES, {
    errorMap: () => ({ message: "Select a capital requirement" }),
  }),
  ticketBand: z.enum(TICKET_BANDS, {
    errorMap: () => ({ message: "Select a ticket band" }),
  }),
  urgency: z.enum(URGENCY_OPTIONS, {
    errorMap: () => ({ message: "Select a timeline" }),
  }),
  entityType: z.enum(ENTITY_TYPES, {
    errorMap: () => ({ message: "Select an entity type" }),
  }),
  sector: z.enum(MSME_SECTORS, {
    errorMap: () => ({ message: "Select a sector" }),
  }),
  vintage: z.enum(VINTAGE_BANDS, {
    errorMap: () => ({ message: "Select business vintage" }),
  }),
  annualTurnover: z.enum(ANNUAL_TURNOVER_BANDS, {
    errorMap: () => ({ message: "Select annual turnover" }),
  }),
  profitability: z.enum(PROFITABILITY_PROFILES, {
    errorMap: () => ({ message: "Select profitability" }),
  }),
  existingDebt: z.enum(EXISTING_DEBT_BANDS, {
    errorMap: () => ({ message: "Select existing debt" }),
  }),
  collateral: z.enum(COLLATERAL_TYPES, {
    errorMap: () => ({ message: "Select available collateral" }),
  }),
  gstUdyamRegistered: z.boolean({
    required_error: "Select Yes or No",
    invalid_type_error: "Select Yes or No",
  }),
  companyName: z
    .string()
    .trim()
    .min(2, "Enter the company name")
    .max(160, "Company name is too long"),
  cityState: z
    .string()
    .trim()
    .min(2, "Enter city and state")
    .max(120, "City and state is too long"),
  useOfFunds: z
    .string()
    .trim()
    .min(10, "Describe the use of funds (10+ characters)")
    .max(200, "Use of funds must be 200 characters or fewer"),
  deckUrl: z.union([z.literal(""), z.string().trim().max(500).url("Enter a valid URL")]),
  contactName: z
    .string()
    .trim()
    .min(2, "Enter the contact name")
    .max(120, "Contact name is too long"),
  designation: z
    .string()
    .trim()
    .min(2, "Enter your designation")
    .max(120, "Designation is too long"),
  phoneWhatsApp: phoneSchema,
  email: emailSchema,
});

export const investorEoiSchema = z.object({
  investorCategory: z.enum(INVESTOR_CATEGORIES, {
    errorMap: () => ({ message: "Select an investor category" }),
  }),
  assetInterests: z.array(z.enum(ASSET_INTERESTS)).min(1, "Select at least one asset interest"),
  allocationBand: z.enum(ALLOCATION_BANDS, {
    errorMap: () => ({ message: "Select an allocation band" }),
  }),
  horizon: z.enum(INVESTMENT_HORIZONS, {
    errorMap: () => ({ message: "Select an investment horizon" }),
  }),
  preferredChannel: z.enum(PREFERRED_CHANNELS, {
    errorMap: () => ({ message: "Select a preferred channel" }),
  }),
  fullName: z.string().trim().min(2, "Enter your full name").max(120, "Name is too long"),
  organization: z.string().trim().max(160, "Organization is too long"),
  phoneWhatsApp: phoneSchema,
  email: emailSchema,
  city: z.string().trim().min(2, "Enter your city").max(120, "City is too long"),
  mandateNotes: z.string().trim().max(400, "Mandate notes must be 400 characters or fewer"),
  complianceAccepted: z.literal(true, {
    errorMap: () => ({ message: "You must acknowledge the offline EOI declaration" }),
  }),
});

export type MsmeApplicationInput = z.infer<typeof msmeApplicationSchema>;
export type InvestorEoiInput = z.infer<typeof investorEoiSchema>;
export type InvestorEoiFormValues = Omit<InvestorEoiInput, "complianceAccepted"> & {
  complianceAccepted: boolean;
};

export type MsmeTierScore = "TIER_1" | "TIER_2" | "OUT_OF_MANDATE";

export function computeMsmeTierScore(
  input: Pick<MsmeApplicationInput, "profitability" | "vintage" | "annualTurnover">,
): MsmeTierScore {
  const ebitdaPositive = input.profitability.startsWith("EBITDA Positive");
  if (ebitdaPositive && input.vintage !== "<2 Years" && input.annualTurnover !== "<₹5Cr") {
    return "TIER_1";
  }
  if (input.vintage === "<2 Years" && input.profitability === "Pre-Profit") {
    return "OUT_OF_MANDATE";
  }
  return "TIER_2";
}
