import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { MsmeDiagnosticForm } from "@/components/site/intake/MsmeDiagnosticForm";
import { CAPITAL_SOLUTIONS, MSME_ELIGIBILITY } from "@/lib/content";

export const Route = createFileRoute("/msmes")({
  head: () => ({
    meta: [
      { title: "Business Loans & Structured Debt — Brahmaputra Capital" },
      {
        name: "description",
        content:
          "Business loans, working capital, term loans, structured debt and private growth capital for operating MSMEs in Assam. Start a three-step capital diagnostic.",
      },
      { property: "og:title", content: "Capital for Businesses — Brahmaputra Capital" },
      { property: "og:url", content: "/msmes" },
    ],
    links: [{ rel: "canonical", href: "/msmes" }],
  }),
  component: MSMEsPage,
});

function MSMEsPage() {
  return (
    <>
      <PageHero
        eyebrow="Capital for Businesses"
        title="Business Loans, Working Capital & Structured Debt."
        accent="Private Capital for Operating MSMEs."
        subtitle="From business loans and working capital to term loans, structured debt and private growth capital — tell us what the business needs. A partner reviews every diagnostic within 48 business hours."
        cta={
          <a href="#diagnostic" className="btn-primary">
            Start Capital Diagnostic <ArrowRight className="h-4 w-4" />
          </a>
        }
      />

      <section className="border-b border-line py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Capital Solutions</p>
            <h2 className="mt-3">Instrument Matrix</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Indicative ranges only. Final terms are subject to diligence and offline
              documentation.
            </p>
          </div>
          <div className="mt-8 overflow-x-auto border border-line">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="bg-surface">
                <tr className="border-b border-line">
                  <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                    Instrument
                  </th>
                  <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                    Typical Ticket
                  </th>
                  <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                    Indicative Horizon
                  </th>
                  <th className="px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
                    Ideal Fit
                  </th>
                </tr>
              </thead>
              <tbody>
                {CAPITAL_SOLUTIONS.map((solution) => (
                  <tr key={solution.instrument} className="border-b border-line last:border-b-0">
                    <td className="px-4 py-4 font-medium text-ink">{solution.instrument}</td>
                    <td className="px-4 py-4 font-mono text-accent">{solution.ticket}</td>
                    <td className="px-4 py-4 font-mono text-muted">{solution.horizon}</td>
                    <td className="px-4 py-4 text-muted">{solution.idealFit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface-2 py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Eligibility</p>
            <h2 className="mt-3">Who We Work With</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Clear minimums for operating businesses. Exceptions may be discussed offline where
              cash flows and collateral are strong.
            </p>
          </div>
          <dl className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {MSME_ELIGIBILITY.map((item) => (
              <div key={item.label} className="bg-canvas p-5">
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {item.label}
                </dt>
                <dd className="mt-2 text-sm font-medium text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="diagnostic" className="scroll-mt-24 py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Capital Diagnostic</p>
            <h2 className="mt-3">Three steps. Step one is tap-only.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              No PAN, Aadhaar, CIBIL or bank numbers are requested at this stage.
            </p>
          </div>
          <div className="mt-8 max-w-3xl">
            <MsmeDiagnosticForm />
          </div>
        </div>
      </section>
    </>
  );
}
