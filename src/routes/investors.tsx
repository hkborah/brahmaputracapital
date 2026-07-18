import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, Quote, ArrowRight, Search, ShieldCheck, LineChart, Scale } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/investors")({
  head: () => ({
    meta: [
      { title: "For Investors — Vetted Deal Flow | Brahmaputra Capital" },
      { name: "description", content: "Curated, revenue-generating MSMEs in Assam. Direct equity, institutional governance, and hands-on operational support for HNIs and family offices." },
      { property: "og:title", content: "For Investors — Brahmaputra Capital" },
      { property: "og:url", content: "/investors" },
    ],
    links: [{ rel: "canonical", href: "/investors" }],
  }),
  component: InvestorsPage,
});

const TESTIMONIALS = [
  { quote: "Brahmaputra Capital gave us diligence quality we usually only see in metros — for deals in our own backyard.", who: "Family Office · Guwahati" },
  { quote: "The direct equity model finally answers our fiduciary concerns with pooled vehicles.", who: "HNI Investor · Mumbai" },
  { quote: "Post-investment governance is the differentiator. Our founders get real operational lift.", who: "Anchor Investor · Delhi" },
];

function InvestorsPage() {
  const [t, setT] = useState(0);

  return (
    <>
      <PageHero
        eyebrow="For Investors"
        title="Discover Vetted Opportunities."
        accent="Build Your Portfolio."
        subtitle="Access curated, revenue-generating MSMEs in Assam. Direct equity, institutional governance, and hands-on operational support."
        cta={<Link to="/investors" className="btn-gold">Access Deal Flow <ArrowRight className="h-4 w-4" /></Link>}
      />

      {/* Direct Equity Model */}
      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">The Model</p>
            <h2>Direct Equity. Full Transparency.</h2>
          </div>
          <div className="mt-14 rounded-2xl bg-white p-8 md:p-14 shadow-[0_10px_40px_-12px_rgba(10,22,40,0.15)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <Node label="You" sub="Investor" />
              <div className="hidden md:block">
                <svg viewBox="0 0 120 24" className="w-full text-gold" aria-hidden>
                  <line x1="0" y1="12" x2="108" y2="12" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                  <polygon points="108,4 120,12 108,20" fill="currentColor" />
                </svg>
              </div>
              <Node label="MSME" sub="Portfolio Company" />
            </div>
            <div className="mt-10 rounded-lg border border-gold/40 bg-gold-soft/30 p-6 text-center">
              <p className="eyebrow">Brahmaputra Capital</p>
              <p className="mt-2 text-admiral">Facilitation · Diligence · Value-Add</p>
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground max-w-xl mx-auto">
              <span className="font-semibold text-admiral">Brahmaputra Capital never holds your funds.</span>{" "}
              Capital moves directly from investor to MSME.
            </p>
          </div>
        </div>
      </section>

      {/* Family Office Services */}
      <section className="bg-admiral text-white py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Family Office Services</p>
            <h2 className="!text-gold">A Full-Stack Partner.</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Search, title: "Deal Flow Curation", body: "Vetted MSMEs matched to your sector, ticket size, and hold-period preferences." },
              { icon: ShieldCheck, title: "End-to-End Diligence", body: "Financial, legal, operational, and reference checks — before you commit a rupee." },
              { icon: LineChart, title: "Portfolio Monitoring", body: "Real-time KPI dashboards, quarterly board updates, and covenant tracking." },
              { icon: Scale, title: "Tax & Succession", body: "Deal structuring, estate planning, and exit support with tax-efficient structures." },
            ].map((c) => (
              <div key={c.title} className="card-institutional">
                <c.icon className="h-8 w-8 text-gold" />
                <h3 className="mt-5 !text-white !text-lg">{c.title}</h3>
                <p className="mt-3 text-sm text-white/70">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Anchor Corner */}
      <section className="bg-navy text-white py-24">
        <div className="container-x">
          <div className="max-w-3xl rounded-2xl border border-gold/40 bg-admiral p-10">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-gold" />
              <p className="eyebrow !text-white/60">Exclusive</p>
            </div>
            <h2 className="!text-gold mt-3">Anchor Corner</h2>
            <p className="mt-4 text-white/75 max-w-xl">
              A private track for anchor investors: pre-launch access to marquee deals,
              co-investment rights, and reserved allocations in oversubscribed rounds.
            </p>
            <div className="mt-8">
              <Link to="/investors" className="btn-gold">Request Access <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-offwhite py-24">
        <div className="container-x max-w-3xl">
          <p className="eyebrow mb-4">Voices</p>
          <h2>What Our Investors Say</h2>
          <div className="mt-10 rounded-2xl bg-white p-10 shadow-[0_10px_40px_-12px_rgba(10,22,40,0.12)]">
            <Quote className="h-8 w-8 text-gold" />
            <p className="mt-5 font-serif text-2xl leading-snug text-admiral">
              "{TESTIMONIALS[t].quote}"
            </p>
            <p className="mt-6 text-sm uppercase tracking-[0.14em] text-muted-foreground">
              — {TESTIMONIALS[t].who}
            </p>
            <div className="mt-8 flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Testimonial ${i + 1}`}
                  onClick={() => setT(i)}
                  className={`h-2 rounded-full transition-all ${i === t ? "w-10 bg-gold" : "w-2 bg-border"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Risk Disclaimer */}
      <section className="bg-offwhite pb-16">
        <div className="container-x">
          <p className="text-xs text-platinum max-w-3xl leading-relaxed">
            Risk Disclaimer: Investments in unlisted MSMEs are illiquid and carry the risk of
            partial or total loss of capital. Past performance is not indicative of future
            results. Brahmaputra Capital is a facilitator and service provider, not a pooled
            investment fund. Please consult your financial advisor.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-navy text-white py-20">
        <div className="container-x text-center">
          <h2 className="!text-white">Ready to see the deals?</h2>
          <p className="mt-3 text-platinum">Get onboarded in a single conversation.</p>
          <div className="mt-8">
            <Link to="/investors" className="btn-gold">Get Started as an Investor</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Node({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="rounded-xl bg-admiral text-white p-6 text-center">
      <p className="font-serif text-2xl">{label}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gold">{sub}</p>
    </div>
  );
}
