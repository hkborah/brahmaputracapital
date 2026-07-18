import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  Check,
  FileText,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/msmes")({
  head: () => ({
    meta: [
      { title: "For MSMEs — Growth Equity | Brahmaputra Capital" },
      { name: "description", content: "Growth equity for revenue-generating MSMEs in Assam. ₹50L+ revenue, 3+ years, Udyam-registered, positive EBITDA." },
      { property: "og:title", content: "For MSMEs — Brahmaputra Capital" },
      { property: "og:url", content: "/msmes" },
    ],
    links: [{ rel: "canonical", href: "/msmes" }],
  }),
  component: MSMEsPage,
});

const STEPS = [
  { phase: "Origination", title: "Submit", body: "Founder submits application and preliminary financials." },
  { phase: "Origination", title: "Screening", body: "Team screens for eligibility, sector fit, and scale." },
  { phase: "Origination", title: "Shortlist", body: "Qualified MSMEs advance to the pitch stage." },
  { phase: "Evaluation", title: "Pitch", body: "Founder presents to investment committee." },
  { phase: "Evaluation", title: "Scoring", body: "Proprietary scoring across financials, market, team." },
  { phase: "Evaluation", title: "Diligence", body: "Full financial, legal, operational, and reference checks." },
  { phase: "Execution", title: "Approval", body: "Investment committee green-lights term sheet." },
  { phase: "Execution", title: "SHA Execution", body: "Shareholders' agreement and definitive documents signed." },
  { phase: "Execution", title: "Capital Transfer", body: "Capital moves directly from investor to MSME." },
];

const DOCS = [
  "Certificate of Incorporation & MOA/AOA",
  "Udyam Registration Certificate",
  "Audited Financials (last 3 years)",
  "GST Returns (last 12 months)",
  "Bank Statements (last 12 months)",
  "Founder / Director KYC",
  "Pitch Deck & Business Plan",
];

const FAQS = [
  { q: "What ticket sizes do you facilitate?", a: "Typical rounds range from ₹2 Cr to ₹25 Cr, structured as equity or CCPS depending on the deal." },
  { q: "How long does the process take?", a: "From submission to capital transfer, expect 10 to 14 weeks for a well-documented business." },
  { q: "Do you charge founders?", a: "A modest success fee is charged only on closed rounds. There are no upfront charges." },
  { q: "Do you take board seats?", a: "We negotiate governance rights aligned with investor interests, including observer or board seats where warranted." },
];

const Q = [
  { q: "Is your annual revenue above ₹50 lakhs?", key: "revenue" },
  { q: "Have you been operating for 3+ years?", key: "years" },
  { q: "Do you have a valid Udyam Registration?", key: "udyam" },
  { q: "Are your financials audited?", key: "audit" },
  { q: "Are you EBITDA positive?", key: "ebitda" },
] as const;

function MSMEsPage() {
  return (
    <>
      <PageHero
        eyebrow="For MSMEs"
        title="Raise Capital. Scale Your Business."
        accent="Growth Equity for Assam's MSMEs."
        subtitle="Revenue-generating MSMEs with 3+ years of operations, ₹50L+ annual revenue, and Udyam Registration."
        cta={<a href="#assessment" className="btn-gold">Start Your Application <ArrowRight className="h-4 w-4" /></a>}
      />

      {/* Eligibility */}
      <section className="bg-offwhite py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Eligibility</p>
            <h2>Who We Back</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: "Revenue", value: "₹50 Lakhs+ Annual" },
              { label: "Years", value: "3+ Years of Operations" },
              { label: "Registration", value: "Valid Udyam Registration" },
              { label: "Profitability", value: "Positive EBITDA" },
            ].map((c) => (
              <div key={c.label} className="card-light flex items-start gap-4">
                <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-gold text-admiral">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{c.label}</p>
                  <p className="mt-1 font-serif text-lg text-admiral">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-admiral text-white py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">The Journey</p>
            <h2 className="!text-gold">Nine Steps. Three Phases.</h2>
          </div>
          <ol className="mt-16 relative border-l-2 border-gold/40 ml-4 space-y-10">
            {STEPS.map((s, i) => (
              <li key={i} className="pl-8">
                <div className="absolute -left-[19px] mt-1 flex h-9 w-9 items-center justify-center rounded-full bg-gold text-admiral font-semibold">
                  {i + 1}
                </div>
                <p className="eyebrow !text-white/50 !text-[11px]">{s.phase}</p>
                <h3 className="mt-1 !text-white !text-xl">{s.title}</h3>
                <p className="mt-2 text-sm text-white/70 max-w-xl">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Documents */}
      <section className="bg-offwhite py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Documents</p>
            <h2>What You'll Need</h2>
          </div>
          <div className="mt-10 grid gap-3">
            {DOCS.map((d) => (
              <details key={d} className="group rounded-lg bg-white border border-border p-5 open:shadow-md transition-shadow">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-gold" />
                    <span className="font-medium text-admiral">{d}</span>
                  </div>
                  <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground pl-8">
                  Upload accepted formats: PDF, PNG, JPG. Max 25 MB per file.
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment */}
      <ReadinessQuiz />

      {/* FAQ */}
      <section className="bg-offwhite py-20">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">FAQ</p>
            <h2>Common Questions</h2>
          </div>
          <div className="mt-10 grid gap-3 max-w-3xl">
            {FAQS.map((f) => (
              <details key={f.q} className="group rounded-lg bg-white border border-border p-5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <span className="font-medium text-admiral">{f.q}</span>
                  <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-navy text-white py-20">
        <div className="container-x text-center">
          <h2 className="!text-white">Take the first step.</h2>
          <p className="mt-3 text-platinum">Complete your application in under 15 minutes.</p>
          <div className="mt-8">
            <Link to="/msmes" className="btn-gold">Apply Now</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function ReadinessQuiz() {
  const [answers, setAnswers] = useState<Record<string, boolean | undefined>>({});
  const answered = Object.values(answers).filter((v) => v !== undefined).length;
  const yes = Object.values(answers).filter((v) => v === true).length;
  const done = answered === Q.length;
  const score = useMemo(() => Math.round((yes / Q.length) * 100), [yes]);

  const verdict =
    score >= 80 ? { title: "You look ready.", tone: "text-success", body: "Submit your application — we'll respond within 5 business days." } :
    score >= 60 ? { title: "You're close.", tone: "text-gold", body: "Address the remaining gaps and we'll fast-track your review." } :
                  { title: "Not quite yet.", tone: "text-alert", body: "Build a few more quarters of history — our resources can help you prepare." };

  return (
    <section id="assessment" className="bg-navy text-white py-24">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow mb-4">Assessment</p>
          <h2 className="!text-gold">Check Your Readiness</h2>
          <p className="mt-4 text-white/70">Five questions. Instant read on where you stand.</p>
        </div>

        <div className="mt-12 grid gap-5 max-w-3xl">
          {Q.map((item) => (
            <div key={item.key} className="rounded-lg bg-admiral/60 border border-white/10 p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <p className="text-white">{item.q}</p>
              <div className="flex gap-2">
                {[
                  { label: "Yes", value: true },
                  { label: "No", value: false },
                ].map((o) => {
                  const active = answers[item.key] === o.value;
                  return (
                    <button
                      key={o.label}
                      onClick={() => setAnswers((a) => ({ ...a, [item.key]: o.value }))}
                      className={`px-5 py-2 rounded text-sm font-semibold uppercase tracking-wider transition-colors ${
                        active
                          ? "bg-gold text-admiral"
                          : "border border-white/30 text-white hover:border-gold hover:text-gold"
                      }`}
                    >
                      {o.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {done && (
          <div className="mt-10 max-w-3xl rounded-xl border border-gold/40 bg-admiral p-8">
            <p className="eyebrow">Result</p>
            <h3 className={`mt-2 !text-2xl ${verdict.tone}`}>{verdict.title}</h3>
            <p className="mt-3 text-white/75">{verdict.body}</p>
            <div className="mt-6 h-2 rounded bg-white/10 overflow-hidden">
              <div className="h-full bg-gold transition-all" style={{ width: `${score}%` }} />
            </div>
            <p className="mt-2 text-xs text-white/60">Readiness score: {score}%</p>
          </div>
        )}
      </div>
    </section>
  );
}
