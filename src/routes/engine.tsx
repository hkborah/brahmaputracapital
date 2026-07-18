import { createFileRoute } from "@tanstack/react-router";
import { Shield, Cog, Cpu } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";
import t4 from "@/assets/team-4.jpg";

export const Route = createFileRoute("/engine")({
  head: () => ({
    meta: [
      { title: "The Engine — Value-Add Team | Brahmaputra Capital" },
      { name: "description", content: "CAs, IIT/IIM alumni, and industry experts driving execution inside portfolio companies. Financial rigour, operations, and technology deployment." },
      { property: "og:title", content: "The Engine — Brahmaputra Capital" },
      { property: "og:url", content: "/engine" },
    ],
    links: [{ rel: "canonical", href: "/engine" }],
  }),
  component: EnginePage,
});

const EXPERTS = [
  { img: t1, name: "Arjun Bhattacharya", title: "Managing Partner", cred: "Ex-Kotak · IIM Ahmedabad" },
  { img: t2, name: "Priya Deka", title: "Head of Diligence", cred: "CA · Ex-Big Four" },
  { img: t3, name: "Rajiv Sharma", title: "Operating Partner", cred: "IIT Bombay · Ex-McKinsey" },
  { img: t4, name: "Anjali Barua", title: "Head of Value-Add", cred: "Ex-Flipkart · IIM Bangalore" },
];

const CASES = [
  { sector: "Agri-tech", metric: "3.2×", body: "Revenue grew 3.2× over 18 months after unit-economics rework and channel expansion." },
  { sector: "Handloom", metric: "48%", body: "Gross margin lifted 48% via digital storefront and D2C pricing discipline." },
  { sector: "Diagnostics", metric: "6 → 14", body: "Expanded from 6 to 14 centres in 24 months with structured capex staging." },
];

function EnginePage() {
  return (
    <>
      <PageHero
        eyebrow="The Engine"
        title="Our Value-Add Engine."
        accent="We Don't Just Invest. We Build."
        subtitle="A curated panel of CAs, IIT/IIM alumni, and industry experts actively partner with portfolio companies to drive execution."
      />

      {/* Pillars */}
      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Three Pillars</p>
            <h2>How We Add Value</h2>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {[
              { icon: Shield, title: "Financial & Governance Rigour", body: "Embedded CAs, monthly MIS, audit trails, board hygiene, covenant tracking, and pre-audit readiness — from month one." },
              { icon: Cog, title: "Strategic & Operational Execution", body: "IIT/IIM operators drive pricing, distribution, hiring, unit economics, and geographic expansion playbooks tailored to each business." },
              { icon: Cpu, title: "Technology Deployment", body: "AI, IoT, and automation retrofitted into legacy operations — inventory, procurement, quality, and demand planning." },
            ].map((p) => (
              <div key={p.title} className="card-light">
                <p.icon className="h-9 w-9 text-gold" />
                <h3 className="mt-5 !text-xl">{p.title}</h3>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expert Panel */}
      <section className="bg-admiral text-white py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Expert Panel</p>
            <h2 className="!text-gold">Operators. Not Observers.</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {EXPERTS.map((e) => (
              <div key={e.name} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg border-t-4 border-gold">
                  <img src={e.img} alt={e.name} width={768} height={960} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h4 className="mt-4 !text-white">{e.name}</h4>
                <p className="text-sm text-gold">{e.title}</p>
                <p className="text-xs text-white/60 mt-1">{e.cred}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Case Studies</p>
            <h2>Signal, Not Noise.</h2>
            <p className="mt-4 text-muted-foreground">Anonymised outcomes from portfolio companies.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {CASES.map((c) => (
              <div key={c.sector} className="card-light">
                <p className="eyebrow">{c.sector}</p>
                <div className="mt-3 font-serif text-5xl text-gold">{c.metric}</div>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
