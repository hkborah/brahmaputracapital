import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ChevronDown,
  Shield,
  Cog,
  Cpu,
  TrendingUp,
  Landmark,
  Wallet,
  ArrowRight,
  Leaf,
  Building2,
  Code2,
  Stethoscope,
  Shirt,
  Sun,
  Truck,
  ShoppingBag,
} from "lucide-react";
import heroImg from "@/assets/hero-office.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brahmaputra Capital — Connecting Local Capital to Local Enterprise" },
      {
        name: "description",
        content:
          "Assam's first direct-equity platform for revenue-generating MSMEs. Vetted deal flow for HNIs and family offices; institutional growth equity for MSMEs.",
      },
      { property: "og:title", content: "Brahmaputra Capital — Connecting Local Capital to Local Enterprise" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative min-h-screen flex items-center text-white overflow-hidden">
        <img
          src={heroImg}
          alt="Corporate office overlooking the Brahmaputra River in Guwahati"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-admiral/70" />
        <div className="absolute top-24 left-0 h-1 w-40 bg-gold" />
        <div className="container-x relative z-10 py-32">
          <p className="eyebrow mb-5 animate-fade-up">Assam · Direct Equity · Institutional</p>
          <h1 className="!text-white max-w-4xl animate-fade-up">
            Capital Exists on Both Sides.
            <br />
            <span className="text-gold">We Make It Meet.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-white/85 animate-fade-up">
            Assam's first direct-equity platform for revenue-generating MSMEs.
            Connecting local capital to local enterprise with national-calibre governance.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-fade-up">
            <Link to="/msmes" className="btn-gold">
              I am an MSME seeking growth <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/investors" className="btn-outline">
              I am an Investor seeking deals
            </Link>
          </div>

          <div className="mt-16 pt-8 border-t border-white/10">
            <p className="text-[11px] uppercase tracking-[0.24em] text-white/50 mb-4">
              In association with
            </p>
            <div className="flex flex-wrap items-center gap-x-10 gap-y-4 text-white/60">
              {["Assam Startup", "SIDBI", "₹397 Cr Policy", "FICCI Assam", "MSME-DI"].map((n) => (
                <span
                  key={n}
                  className="font-serif text-base md:text-lg tracking-tight transition-colors hover:text-gold"
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold animate-bounce-y">
          <ChevronDown className="h-8 w-8" />
        </div>
      </section>

      {/* ================= SECTION 2 · MISSING MIDDLE ================= */}
      <section className="bg-admiral text-white py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">The Problem</p>
            <h2 className="!text-gold">The Missing Middle</h2>
            <p className="mt-5 text-lg text-white/75">
              Assam has over 3.5 lakh registered MSMEs. Only 0.3% ever become
              medium enterprises. The gap isn't ambition — it's access.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Wallet, title: "Capital Gap", body: "MSMEs lack patient growth equity to scale beyond a single facility, a single geography, a single product line." },
              { icon: Landmark, title: "Bank Collateral", body: "Banks require assets founders don't have. Credit worthy businesses stall for want of secured lending." },
              { icon: TrendingUp, title: "Idle Capital", body: "HNI and family office capital leaves Assam for public markets and metros, chasing opportunities it can't diligence locally." },
            ].map((c) => (
              <div key={c.title} className="card-institutional">
                <c.icon className="h-8 w-8 text-gold" />
                <h3 className="mt-5 !text-white !text-xl">{c.title}</h3>
                <p className="mt-3 text-sm text-white/70">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 3 · HOW CAPITAL FLOWS ================= */}
      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">The Solution</p>
            <h2>How Capital Flows</h2>
          </div>

          <div className="mt-14 rounded-2xl bg-white p-8 md:p-14 shadow-[0_10px_40px_-12px_rgba(10,22,40,0.15)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 items-center">
              <FlowNode label="Investor" sub="HNI / Family Office" />
              <div className="hidden md:flex flex-col items-center">
                <FlowArrow />
                <span className="mt-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">Direct Capital</span>
              </div>
              <FlowNode label="MSME" sub="Revenue-generating" />
            </div>
            <div className="mt-10 rounded-lg border border-gold/40 bg-gold-soft/30 p-6 text-center">
              <p className="eyebrow">Brahmaputra Capital</p>
              <p className="mt-2 text-base text-admiral">
                Screening · Diligence · Structuring · Governance · Value-Add
              </p>
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground max-w-2xl mx-auto">
              Capital moves directly, investor to MSME. Brahmaputra Capital facilitates, diligences,
              and structures — but <span className="font-semibold text-admiral">never holds client funds.</span>
            </p>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4 · VALUE ADD ENGINE ================= */}
      <section className="bg-admiral text-white py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">The Engine</p>
            <h2 className="!text-gold">Our Value-Add Engine</h2>
            <p className="mt-5 text-2xl font-serif text-white/85">We don't just invest. We build.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Shield, title: "Financial & Governance Rigour", body: "CAs embedded with portfolio companies. Monthly MIS, board discipline, audit-ready books from day one." },
              { icon: Cog, title: "Strategic & Operational Execution", body: "IIT and IIM alumni driving growth — pricing, distribution, hiring, unit economics, expansion playbooks." },
              { icon: Cpu, title: "Technology Deployment", body: "AI, IoT and automation retrofitted into legacy operations to unlock margin and scale." },
            ].map((p) => (
              <div key={p.title} className="card-institutional">
                <p.icon className="h-9 w-9 text-gold" />
                <h3 className="mt-5 !text-white !text-xl">{p.title}</h3>
                <p className="mt-3 text-sm text-white/70">{p.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link to="/engine" className="inline-flex items-center gap-2 text-gold hover:underline text-sm font-semibold uppercase tracking-[0.12em]">
              Explore the Engine <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ================= SECTION 5 · BY THE NUMBERS ================= */}
      <section className="bg-navy text-white py-24">
        <div className="container-x">
          <p className="eyebrow mb-4">By the Numbers</p>
          <div className="grid gap-12 md:grid-cols-3 mt-10">
            {[
              { n: "3.5 Lakh+", l: "Registered MSMEs in Assam" },
              { n: "0.3%", l: "MSMEs that become medium enterprises" },
              { n: "₹397 Cr", l: "Assam Startup Policy outlay" },
            ].map((s) => (
              <div key={s.n}>
                <div className="font-serif text-5xl md:text-6xl text-gold">{s.n}</div>
                <p className="mt-3 text-sm text-white/70 max-w-[220px]">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 6 · SECTORS ================= */}
      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Coverage</p>
            <h2>Sectors We Cover</h2>
            <p className="mt-5 text-muted-foreground">
              A curated aperture across Assam's fastest-scaling categories.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Leaf, name: "Agri-tech & Food Processing" },
              { icon: Building2, name: "Tourism & Hospitality" },
              { icon: Code2, name: "IT / ITeS / SaaS" },
              { icon: Stethoscope, name: "Healthcare & Diagnostics" },
              { icon: Shirt, name: "Handloom & Textiles" },
              { icon: Sun, name: "Renewable Energy" },
              { icon: Truck, name: "Logistics & E-commerce" },
              { icon: ShoppingBag, name: "FMCG & Consumer Goods" },
            ].map((s) => (
              <div key={s.name} className="card-light !p-6 flex flex-col items-start gap-3">
                <s.icon className="h-6 w-6 text-gold" />
                <p className="text-sm font-semibold text-admiral leading-snug">{s.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SECTION 7 · FINAL CTA ================= */}
      <section className="bg-navy text-white py-24">
        <div className="container-x text-center">
          <h2 className="!text-white">Ready to Grow?</h2>
          <p className="mt-4 text-platinum max-w-xl mx-auto">
            Join Assam's most trusted MSME equity platform.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/msmes" className="btn-gold">Apply Now</Link>
            <Link to="/investors" className="btn-outline">Explore Deal Flow</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function FlowNode({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="rounded-xl border border-admiral/10 bg-admiral text-white p-6 text-center">
      <p className="font-serif text-2xl">{label}</p>
      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-gold">{sub}</p>
    </div>
  );
}

function FlowArrow() {
  return (
    <svg viewBox="0 0 120 24" className="w-full max-w-[220px] text-gold" aria-hidden>
      <line x1="0" y1="12" x2="108" y2="12" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
      <polygon points="108,4 120,12 108,20" fill="currentColor" />
    </svg>
  );
}
