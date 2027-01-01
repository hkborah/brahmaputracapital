import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { MsmeDiagnosticForm } from "@/components/site/intake/MsmeDiagnosticForm";
import { CAPITAL_SOLUTIONS, MSME_ELIGIBILITY } from "@/lib/content";

export const Route = createFileRoute("/msmes")({
  head: () => ({
    meta: [
      { title: "Business Loans & Structured Debt - Brahmaputra Capital" },
      {
        name: "description",
        content:
          "Business loans, working capital, term loans, structured debt and private growth capital for operating MSMEs in Assam. Start a three-step capital diagnostic.",
      },
      { property: "og:title", content: "Capital for Businesses - Brahmaputra Capital" },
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
        subtitle="From business loans and working capital to term loans, structured debt and private growth capital - tell us what the business needs. A partner reviews every diagnostic within 48 business hours."
        cta={
          <a href="#diagnostic" className="btn-gold">
            Start Capital Diagnostic <ArrowRight className="h-4 w-4" />
          </a>
        }
      />

      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Capital Solutions</p>
            <h2>Instrument Matrix</h2>
            <p className="mt-5 text-muted-foreground">
              Indicative ranges only. Final terms are subject to diligence and offline
              documentation.
            </p>
          </div>
          <div className="mt-12 overflow-x-auto rounded-2xl bg-white shadow-[0_10px_40px_-12px_rgba(10,22,40,0.15)]">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="bg-admiral">
                <tr>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                    Instrument
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                    Typical Ticket
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                    Indicative Horizon
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-gold">
                    Ideal Fit
                  </th>
                </tr>
              </thead>
              <tbody>
                {CAPITAL_SOLUTIONS.map((solution) => (
                  <tr key={solution.instrument} className="border-b border-border last:border-b-0">
                    <td className="px-5 py-5 font-serif text-lg text-admiral">
                      {solution.instrument}
                    </td>
                    <td className="px-5 py-5 font-semibold text-gold-deep">{solution.ticket}</td>
                    <td className="px-5 py-5 text-muted-foreground">{solution.horizon}</td>
                    <td className="px-5 py-5 text-muted-foreground">{solution.idealFit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-admiral py-24 text-white">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Eligibility</p>
            <h2 className="!text-gold">Who We Work With</h2>
            <p className="mt-5 text-white/75">
              Clear minimums for operating businesses. Exceptions may be discussed offline where
              cash flows and collateral are strong.
            </p>
          </div>
          <dl className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {MSME_ELIGIBILITY.map((item) => (
              <div key={item.label} className="card-institutional">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">
                  {item.label}
                </dt>
                <dd className="mt-3 font-serif text-lg text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="diagnostic" className="scroll-mt-24 bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Capital Diagnostic</p>
            <h2>Three steps. Step one is tap-only.</h2>
            <p className="mt-5 text-muted-foreground">
              No PAN, Aadhaar, CIBIL or bank numbers are requested at this stage.
            </p>
          </div>
          <div className="mt-12 max-w-3xl">
            <MsmeDiagnosticForm />
          </div>
        </div>
      </section>
    </>
  );
}
