import { createFileRoute } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/legal")({
  head: () => ({
    meta: [
      { title: "Legal & Compliance - Brahmaputra Capital" },
      {
        name: "description",
        content:
          "Private placement compliance, SEBI disclaimer, privacy policy, terms of service and data protection policy for Brahmaputra Capital.",
      },
      { property: "og:title", content: "Legal & Compliance - Brahmaputra Capital" },
      { property: "og:url", content: "/legal" },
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
        accent="Transparency. Governance. Compliance."
      />
      <section className="bg-offwhite py-20">
        <div className="container-x max-w-3xl space-y-14">
          <Block title="SEBI Disclaimer">
            <p>
              Brahmaputra Capital is a facilitator and private capital desk, not a pooled investment
              fund, and is not registered with SEBI as an Alternative Investment Fund. We do not
              hold client funds. All investments or credit facilities are arranged directly between
              the investor and the investee entity. Investments in unlisted securities and private
              credit carry risk, including possible loss of principal.
            </p>
          </Block>

          <Block title="Private Placement & Solicitation Compliance">
            <p>
              This website is informational only. Brahmaputra Capital does not publicly offer or
              solicit securities or debt instruments online. Any offering, if made, will be through
              a private placement in compliance with the Companies Act, 2013 and applicable SEBI
              private placement regulations, to a limited set of identified persons on a private
              basis. Nothing on this website constitutes a public offer, advertisement, or
              invitation to subscribe to any security or debt instrument.
            </p>
          </Block>

          <Block title="Privacy Policy">
            <p>
              We collect personal and business information solely to provide our services -
              including capital diagnostics, mandate registration, diligence, and offline
              engagement. We do not sell personal data to third parties. Information may be shared
              with counterparties, advisors and regulators strictly as required to complete a
              transaction or comply with law.
            </p>
            <p>
              Users may request access, correction or deletion of their personal data by writing to{" "}
              <a
                href="mailto:info@brahmaputracapital.com"
                className="text-admiral transition-colors hover:text-gold"
              >
                info@brahmaputracapital.com
              </a>
              .
            </p>
          </Block>

          <Block title="Terms of Service">
            <p>
              By using this website you agree to use it for lawful purposes only and to refrain from
              any activity that could damage, disable, or impair the site. Content on this site is
              for informational purposes and does not constitute an offer to sell or a solicitation
              to purchase securities or debt instruments.
            </p>
            <p>
              All eligibility criteria, indicative ticket ranges, investment structures and
              processes described are indicative and subject to change. Definitive terms will be
              documented in transaction-specific agreements executed offline.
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

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="!text-2xl">{title}</h2>
      <span className="gold-rule mt-4" />
      <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">{children}</div>
    </div>
  );
}
