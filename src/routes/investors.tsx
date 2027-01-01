import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { InvestorEoiForm } from "@/components/site/intake/InvestorEoiForm";
import { INVESTOR_PROTOCOL } from "@/lib/content";

export const Route = createFileRoute("/investors")({
  head: () => ({
    meta: [
      { title: "Investor Desk — Offline Private Desk | Brahmaputra Capital" },
      {
        name: "description",
        content:
          "An offline Expression of Interest desk for HNIs, family offices, and investors interested in private businesses and assets. No public listings or online subscriptions.",
      },
      { property: "og:title", content: "Investor Desk — Brahmaputra Capital" },
      { property: "og:url", content: "/investors" },
    ],
    links: [{ rel: "canonical", href: "/investors" }],
  }),
  component: InvestorsPage,
});

const OFFLINE_PROTOCOL_POINTS = [
  "No public deal listings or online subscriptions",
  "No projected returns or yield figures displayed",
  "Every mandate is handled privately by a partner",
  "Engagement begins with a registered Expression of Interest",
];

function InvestorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Investor Desk"
        title="Private Mandate Desk."
        accent="Offline engagement only."
        subtitle="An offline Expression of Interest desk for HNIs, family offices, and investors interested in private businesses and assets."
      />

      <section className="border-b border-line py-16">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Institutional Mandate Overview</p>
            <h2 className="mt-3">Private by design.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              The Investor Desk operates as an offline private mandating function for HNIs, family
              offices, and investors interested in private businesses and assets. We do not publish
              live deal listings, borrower identities, projected yields, or any online subscription
              facility. All discussions, diligence and documentation happen offline.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-muted">
              {OFFLINE_PROTOCOL_POINTS.map((line) => (
                <li key={line} className="flex gap-3 border-t border-line pt-3">
                  <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-line bg-surface p-6 md:p-8">
            <p className="eyebrow">Offline Engagement Protocol</p>
            <ol className="mt-6 space-y-6">
              {INVESTOR_PROTOCOL.map((step) => (
                <li
                  key={step.index}
                  className="border-b border-line pb-5 last:border-b-0 last:pb-0"
                >
                  <p className="font-mono text-[11px] tracking-[0.14em] text-accent">
                    {step.index}
                  </p>
                  <h3 className="mt-1 text-base font-medium">{step.title}</h3>
                  <p className="mt-1 text-sm text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="investor-eoi" className="scroll-mt-24 py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Expression of Interest</p>
            <h2 className="mt-3">Register your mandate.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              This is an offline Expression of Interest only. A partner responds within 24–48
              business hours.
            </p>
          </div>
          <div className="mt-8 max-w-4xl">
            <InvestorEoiForm />
          </div>
        </div>
      </section>
    </>
  );
}
