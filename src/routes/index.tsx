import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-office.jpg";
import { FlowDiagram } from "@/components/site/FlowDiagram";
import { PILLARS, PROBLEMS, PROCESS_STEPS } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brahmaputra Capital — Structured Debt & Private Capital for Operating MSMEs" },
      {
        name: "description",
        content:
          "Structured debt, working capital, and private growth capital for operating MSMEs. A private, offline capital desk for businesses and investors.",
      },
      {
        property: "og:title",
        content: "Brahmaputra Capital — Structured Debt & Private Capital for Operating MSMEs",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const MANDATE_TOP = [
  { index: "01", label: "TICKET RANGE", value: "₹50L – ₹15Cr+" },
  { index: "02", label: "TARGET PROFILE", value: "Operating MSMEs" },
  { index: "03", label: "INITIAL DIAGNOSTIC", value: "48-Hour Review" },
  { index: "04", label: "INVESTOR DESK", value: "100% Offline Mandate" },
] as const;

const CAPITAL_INSTRUMENTS = [
  "Working Capital (CC / OD / Invoice)",
  "Term Loans & CapEx Financing",
  "Structured & Mezzanine Debt",
  "Debt Refinancing & Restructuring",
  "Private Growth Capital",
] as const;

const INSTITUTIONAL_STANDARDS = [
  "Structured Credit Pre-Screening",
  "Offline Diligence & Structuring",
  "Zero Public Deal Listings",
  "Strict Promoter & Investor Confidentiality",
] as const;

function Home() {
  return (
    <>
      <section className="relative flex min-h-screen items-center overflow-hidden text-white">
        <img
          src={heroImg}
          alt="Office interior overlooking the Brahmaputra River in Guwahati"
          className="absolute inset-0 h-full w-full object-cover object-center"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-admiral/70" />
        <div className="absolute top-24 left-0 h-1 w-40 bg-gold" />
        <div className="container-x relative z-10 py-32">
          <p className="eyebrow mb-5 animate-fade-up">
            Structured Debt · Private Capital · Institutional
          </p>
          <h1 className="!text-white max-w-4xl animate-fade-up">
            Private capital for
            <br />
            <span className="text-gold">Assam's operating businesses.</span>
          </h1>
          <p className="mt-7 max-w-2xl text-lg text-white/85 animate-fade-up">
            Structured debt, working capital, and private growth capital for operating MSMEs.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Link
              to="/msmes"
              className="group rounded-xl border border-white/15 bg-admiral/70 p-8 backdrop-blur transition-colors hover:border-gold/60"
            >
              <p className="eyebrow">Track 1 · Businesses</p>
              <h2 className="mt-4 !text-white !text-2xl">Structured Debt & Growth Capital</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Business loans, working capital, term loans, structured debt, and private growth
                capital for operating MSMEs.
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-gold">
                Raise Business Capital{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to="/investors"
              className="group rounded-xl border border-white/15 bg-admiral/70 p-8 backdrop-blur transition-colors hover:border-gold/60"
            >
              <p className="eyebrow">Track 2 · Investors</p>
              <h2 className="mt-4 !text-white !text-2xl">Offline Private Mandate Desk</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Register offline interest in private businesses and assets. All discussions and
                diligence happen offline.
              </p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-gold">
                Register Offline Investor Interest{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-admiral py-16 text-white">
        <div className="container-x">
          <div className="overflow-hidden rounded-sm border border-white/10 bg-[#121821]">
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <span className="h-1.5 w-1.5 bg-gold" />
              <h2 className="font-terminal text-[11px] font-medium uppercase tracking-[0.18em] !text-[#E6EDF3]">
                MANDATE ARCHITECTURE
              </h2>
            </div>

            <div className="grid grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
              {MANDATE_TOP.map((item) => (
                <div key={item.index} className="bg-[#121821] p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-terminal text-[11px] text-gold">{item.index}</span>
                    <span className="font-terminal text-[11px] text-white/25">//</span>
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
                      {item.label}
                    </span>
                  </div>
                  <p className="mt-3 font-terminal text-sm text-[#E6EDF3] md:text-base">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="grid gap-px border-t border-white/10 bg-white/10 lg:grid-cols-12">
              <div className="bg-[#121821] p-6 lg:col-span-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                  CAPITAL INSTRUMENTS
                </p>
                <ul className="mt-4">
                  {CAPITAL_INSTRUMENTS.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-4 border-b border-white/10 py-3 last:border-b-0"
                    >
                      <span className="font-terminal text-[11px] text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-terminal text-sm text-[#E6EDF3]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#121821] p-6 lg:col-span-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/55">
                  INSTITUTIONAL STANDARDS
                </p>
                <ul className="mt-4">
                  {INSTITUTIONAL_STANDARDS.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 border-b border-white/10 py-3 last:border-b-0"
                    >
                      <span className="flex h-4 w-4 shrink-0 items-center justify-center border border-white/20">
                        <span className="h-1.5 w-1.5 bg-gold" />
                      </span>
                      <span className="text-sm text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-4">Process</p>
              <h2>Engagement Protocol</h2>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Offline · Partner-led
            </span>
          </div>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <li key={step.index} className="card-light">
                <p className="font-serif text-3xl text-gold">{step.index}</p>
                <h3 className="mt-4 !text-xl">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-admiral py-24 text-white">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">The Problem</p>
            <h2 className="!text-gold">The Missing Middle</h2>
            <p className="mt-5 text-lg text-white/75">
              Assam has over 3.5 lakh registered MSMEs. Only 0.3% ever become medium enterprises.
              The gap isn't ambition — it's access.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PROBLEMS.map((item, index) => (
              <div key={item.title} className="card-institutional">
                <p className="font-serif text-2xl text-gold">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 !text-white !text-xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">The Solution</p>
            <h2>Two Tracks. One Standard of Diligence.</h2>
            <p className="mt-5 text-muted-foreground">
              We separate business capital from investor engagement so each track is handled with
              the right process, documentation and risk discipline.
            </p>
          </div>
          <div className="mt-14">
            <FlowDiagram />
          </div>
        </div>
      </section>

      <section className="bg-admiral py-24 text-white">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">The Engine</p>
            <h2 className="!text-gold">Structured Underwriting. Execution Discipline.</h2>
            <p className="mt-5 text-white/75">
              Credit and capital readiness support that strengthens the business before, during and
              after a financing conversation.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="card-institutional">
                <pillar.icon className="h-9 w-9 text-gold" />
                <h3 className="mt-5 !text-white !text-xl">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{pillar.short}</p>
              </div>
            ))}
          </div>
          <div className="mt-12">
            <Link
              to="/engine"
              className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-gold hover:underline"
            >
              Explore the Engine <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-navy py-24 text-white">
        <div className="container-x text-center">
          <h2 className="!text-white">Structured Capital for Operating Businesses.</h2>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/msmes" className="btn-gold">
              Apply for Capital
            </Link>
            <Link to="/investors" className="btn-outline">
              Submit Investor EOI
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
