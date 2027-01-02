// Single source of truth for site content. Each page renders data it does not own.
import type { LucideIcon } from "lucide-react";
import { BarChart3, BookOpen, FileText, Landmark, Cog, Shield } from "lucide-react";

export interface Person {
  name: string;
  title: string;
  cred: string;
  bio: string;
  photo?: string;
  monogram?: string;
}

const uploadedHkPortrait = Object.values(
  import.meta.glob<{ default: string }>("../assets/hk-borah.{jpg,jpeg,png,webp}", {
    eager: true,
  }),
)[0]?.default;

export interface Pillar {
  icon: LucideIcon;
  title: string;
  short: string;
  long: string;
}

export interface FeaturedResource {
  icon: LucideIcon;
  title: string;
  body: string;
  cta: string;
}

export const NAV = [
  { to: "/msmes", label: "Capital for Businesses" },
  { to: "/investors", label: "Investor Desk" },
  { to: "/about", label: "About" },
  { to: "/legal", label: "Legal" },
] as const;

export const FOOTER_LINKS = [
  {
    title: "Platform",
    items: [
      { to: "/msmes", label: "Capital for Businesses" },
      { to: "/investors", label: "Investor Desk" },
      { to: "/investors", label: "Mandate Overview" },
      { to: "/about", label: "About" },
      { to: "/resources", label: "Resources" },
    ],
  },
  {
    title: "Compliance",
    items: [
      { to: "/legal", label: "Legal & Compliance" },
      { to: "/about", label: "Contact" },
    ],
  },
] as const;

export const PROCESS_STEPS = [
  {
    index: "01",
    title: "Structured Intake",
    body: "A short structured diagnostic captures the shape of the capital requirement.",
  },
  {
    index: "02",
    title: "48-Hr Diagnostic",
    body: "The desk reviews fit, structure and eligibility within two business days.",
  },
  {
    index: "03",
    title: "Diligence & Structuring",
    body: "Financial, legal and collateral diligence with offline term structuring.",
  },
  {
    index: "04",
    title: "Offline Closure",
    body: "Documentation and execution are completed privately, offline, with counsel.",
  },
] as const;

export const PROBLEMS = [
  {
    title: "Capital Gap",
    body: "Creditworthy MSMEs lack flexible debt and structured capital to fund working capital, CapEx, and expansion.",
  },
  {
    title: "Collateral Mismatch",
    body: "Traditional lenders ask for security that growing businesses may not yet hold, stalling creditworthy borrowers.",
  },
  {
    title: "Fragmented Access",
    body: "Investors struggle to find vetted private opportunities locally, while businesses cannot reach the right capital partner.",
  },
] as const;

export const CAPITAL_SOLUTIONS = [
  {
    instrument: "Working Capital",
    ticket: "₹50L–₹5Cr",
    horizon: "12–36 months",
    idealFit: "Receivables, inventory and seasonal cycles",
  },
  {
    instrument: "Term Loan / CapEx",
    ticket: "₹1Cr–₹15Cr",
    horizon: "3–7 years",
    idealFit: "Plant, equipment and capacity expansion",
  },
  {
    instrument: "Structured / Mezzanine Debt",
    ticket: "₹2Cr–₹25Cr",
    horizon: "3–5 years",
    idealFit: "Growth capex with a cash-flow gap",
  },
  {
    instrument: "Private Growth Capital",
    ticket: "₹2Cr–₹25Cr",
    horizon: "5–7 years",
    idealFit: "Profitable businesses seeking long-term growth capital",
  },
  {
    instrument: "Debt Refinancing",
    ticket: "₹50L–₹10Cr",
    horizon: "12–36 months",
    idealFit: "Refinancing high-cost or short-tenor debt",
  },
] as const;

export const MSME_ELIGIBILITY = [
  { label: "Operating History", value: "2+ years preferred" },
  { label: "Annual Turnover", value: "₹5 Cr+" },
  { label: "Profitability", value: "EBITDA positive or breakeven" },
  { label: "Registration", value: "GST + Udyam" },
  { label: "Financial Discipline", value: "Audited or reviewed financials" },
] as const;

export const INVESTOR_PROTOCOL = [
  {
    index: "01",
    title: "Expression of Interest",
    body: "Register your mandate preferences and contact details through the offline EOI.",
  },
  {
    index: "02",
    title: "Partner Call",
    body: "A partner responds within 24–48 business hours to understand objectives and constraints.",
  },
  {
    index: "03",
    title: "Private Mandate Note",
    body: "Relevant opportunities are shared privately by email or in person - never on a public page.",
  },
  {
    index: "04",
    title: "Offline Diligence & Execution",
    body: "Diligence, term negotiation and documentation are completed offline with counsel.",
  },
] as const;

export const PEOPLE: Person[] = [
  {
    name: "Arjun Bhattacharya",
    title: "Managing Partner",
    cred: "Ex-Kotak · IIM Ahmedabad",
    bio: "20 years across investment banking and private capital in Mumbai and Singapore. Returned to Assam to build the region's institutional capital markets.",
  },
  {
    name: "HK Borah",
    title: "Founder & Managing Partner",
    cred: "IIM Calcutta · ISI Bangalore · Certified Independent Director",
    bio: "Founder of Brahmaputra Capital and Pan IIM Consulting Organization (PICO). Formerly Management Consulting Lead at Accenture ASEAN and Chief Investment Officer of IIM Calcutta's incubator, he was brought in to build the startup ecosystem in East and NE India, he is a Certified Independent Director and Lean Six Sigma Master Black Belt (ISI Bangalore) with a track record of over ₹300 Cr raised across MSME and enterprise mandates. He advises operating businesses on debt structuring, capital readiness, bottleneck removal, and institutional governance.",
    photo: uploadedHkPortrait ?? "/assets/hk-borah.jpg",
    monogram: "HK",
  },
  {
    name: "Rajiv Sharma",
    title: "Operating Partner",
    cred: "IIT Bombay · Ex-McKinsey",
    bio: "IIT Bombay alumnus and ex-McKinsey. Twenty years scaling manufacturing and consumer businesses across India.",
  },
  {
    name: "Anjali Barua",
    title: "Head of Value-Add",
    cred: "Ex-Flipkart · IIM Bangalore",
    bio: "Former growth lead at leading consumer internet companies. IIM Bangalore. Drives operational improvement programmes across client businesses.",
  },
];

export const PILLARS: Pillar[] = [
  {
    icon: Shield,
    title: "Credit & Capital Readiness",
    short:
      "Financial diagnostics, MIS hygiene, and a clear view of debt capacity before any term sheet.",
    long: "We assess cash flow, working-capital cycles, debt-service capacity and financial reporting hygiene to prepare operating businesses for structured credit.",
  },
  {
    icon: Cog,
    title: "Debt & Capital Structuring",
    short:
      "The right instrument, tenor and collateral structure matched to the business's cash flows.",
    long: "Working capital, term loans, structured debt and private growth capital are structured around receivable cycles, capex plans and repayment capacity - not a one-size-fits-all product.",
  },
  {
    icon: FileText,
    title: "Execution & Reporting Support",
    short:
      "Hands-on support through diligence, documentation and post-disbursement reporting discipline.",
    long: "We support lenders and businesses through diligence, documentation, drawdown and monthly reporting so that facilities remain compliant and decision-ready.",
  },
];

export const CASES = [
  {
    sector: "Agri-tech",
    metric: "3.2×",
    body: "Revenue grew 3.2× over 18 months after unit-economics rework and channel expansion.",
  },
  {
    sector: "Handloom",
    metric: "48%",
    body: "Gross margin lifted 48% via digital storefront and D2C pricing discipline.",
  },
  {
    sector: "Diagnostics",
    metric: "6 → 14",
    body: "Expanded from 6 to 14 centres in 24 months with structured capex staging.",
  },
] as const;

export const FEATURED: FeaturedResource[] = [
  {
    icon: FileText,
    title: "Debt Readiness Checklist",
    body: "Documents and data discipline expected before a structured credit conversation.",
    cta: "Available on request",
  },
  {
    icon: BookOpen,
    title: "Working Capital Primer",
    body: "How operating businesses can map receivables, inventory and seasonal funding needs.",
    cta: "Available on request",
  },
  {
    icon: BarChart3,
    title: "Structured Credit Explainer",
    body: "A plain-language overview of mezzanine and structured debt for growing MSMEs.",
    cta: "Available on request",
  },
  {
    icon: Landmark,
    title: "State of Assam MSME Report",
    body: "Quarterly data on registrations, funding and sectoral velocity.",
    cta: "Available on request",
  },
];

export const POSTS = [
  {
    title: "Why the Missing Middle Persists - and How We Fix It",
    excerpt: "Structural drivers behind Assam's 0.3% conversion rate from micro to medium.",
    date: "Nov 2026",
  },
  {
    title: "MIS Hygiene Before Credit Diligence",
    excerpt:
      "Why clean monthly reporting shortens underwriting and improves access to structured debt.",
    date: "Oct 2026",
  },
  {
    title: "Deploying Automation Inside a Family-Run Business",
    excerpt: "A field note from an operating business's twelve-month automation journey.",
    date: "Sep 2026",
  },
] as const;

export const EVENTS = [
  {
    d: "12",
    m: "Dec",
    title: "Guwahati Capital Readiness Roundtable · Winter Cohort",
    loc: "Hotel Radisson Blu, Guwahati",
  },
  {
    d: "22",
    m: "Jan",
    title: "Family Office Roundtable",
    loc: "Private · By invitation",
  },
  {
    d: "08",
    m: "Feb",
    title: "Founder Fundamentals · Diligence Ready",
    loc: "Virtual · 3:00 PM IST",
  },
] as const;
