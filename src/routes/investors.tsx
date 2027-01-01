import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { InvestorEoiForm } from "@/components/site/intake/InvestorEoiForm";
import { INVESTOR_PROTOCOL } from "@/lib/content";

export const Route = createFileRoute("/investors")({
  head: () => ({
    meta: [
      { title: "Investor Desk - Offline Private Desk | Brahmaputra Capital" },
      {
        name: "description",
        content:
          "An offline Expression of Interest desk for HNIs, family offices, and investors interested in private businesses and assets. No public listings or online subscriptions.",
      },
      { property: "og:title", content: "Investor Desk - Brahmaputra Capital" },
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

      <section className="bg-offwhite py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">Institutional Mandate Overview</p>
            <h2>Private by design.</h2>
            <p className="mt-5 text-muted-foreground">
              The Investor Desk operates as an offline private mandating function for HNIs, family
              offices, and investors interested in private businesses and assets. We do not publish
              live deal listings, borrower identities, projected yields, or any online subscription
              facility. All discussions, diligence and documentation happen offline.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {OFFLINE_PROTOCOL_POINTS.map((line) => (
                <li key={line} className="flex gap-3 border-t border-border pt-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-gold/40 bg-admiral p-8 text-white md:p-10">
            <p className="eyebrow">Offline Engagement Protocol</p>
            <ol className="mt-7 space-y-6">
              {INVESTOR_PROTOCOL.map((step) => (
                <li
                  key={step.index}
                  className="border-b border-white/10 pb-5 last:border-b-0 last:pb-0"
                >
                  <p className="font-serif text-lg text-gold">{step.index}</p>
                  <h3 className="mt-1 !text-white !text-lg">{step.title}</h3>
                  <p className="mt-1 text-sm text-white/70">{step.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="investor-eoi" className="scroll-mt-24 bg-admiral py-24 text-white">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Expression of Interest</p>
            <h2 className="!text-gold">Register your mandate.</h2>
            <p className="mt-5 text-white/75">
              This is an offline Expression of Interest only. A partner responds within 24–48
              business hours.
            </p>
          </div>
          <div className="mt-12 max-w-4xl">
            <InvestorEoiForm />
          </div>
        </div>
      </section>
    </>
  );
}
