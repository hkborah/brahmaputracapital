import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Legal & Compliance — Brahmaputra Capital" },
      { name: "description", content: "SEBI disclaimer, privacy policy, terms of service, and data protection policy for Brahmaputra Capital." },
      { property: "og:title", content: "Legal & Compliance — Brahmaputra Capital" },
      { property: "og:url", content: "/legal" },
      { name: "robots", content: "index,follow" },
    ],
    links: [{ rel: "canonical", href: "/legal" }],
  }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Legal & Compliance"
        accent="Transparency. Trust. Governance."
        height="40vh"
      />
      <section className="bg-offwhite py-20">
        <div className="container-x max-w-3xl space-y-14">
          <Block title="SEBI Disclaimer">
            <p>
              Brahmaputra Capital is a facilitator and service provider, not a pooled investment
              fund. We do not hold client funds and are not registered with SEBI as an Alternative
              Investment Fund. All investments made through our platform are direct between the
              investor and the investee company. Investments carry risk, including possible loss of
              principal.
            </p>
          </Block>

          <Block title="Privacy Policy">
            <p>
              We collect personal information solely to provide our services — including deal
              facilitation, diligence, and portfolio monitoring. We do not sell personal data to
              third parties. Information may be shared with counterparties, advisors and regulators
              strictly as required to complete a transaction or comply with law.
            </p>
            <p>
              Users may request access, correction or deletion of their personal data by writing to
              privacy@brahmaputracapital.in.
            </p>
          </Block>

          <Block title="Terms of Service">
            <p>
              By using this website you agree to use it for lawful purposes only and to refrain
              from any activity that could damage, disable, or impair the site. Content on this
              site is for informational purposes and does not constitute an offer to sell or a
              solicitation to purchase securities.
            </p>
            <p>
              All eligibility criteria, investment structures and processes described are indicative
              and subject to change. Definitive terms will be documented in transaction-specific
              agreements.
            </p>
          </Block>

          <Block title="Data Protection Policy">
            <p>
              We adhere to the Digital Personal Data Protection Act, 2023 and industry-standard
              security practices, including encryption in transit and at rest, role-based access
              controls, and periodic security reviews. Data is retained only for as long as
              necessary to serve the purposes for which it was collected or as required by law.
            </p>
          </Block>
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="!text-2xl">{title}</h2>
      <span className="gold-rule mt-4" />
      <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}
