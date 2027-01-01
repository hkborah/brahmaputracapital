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

function Home() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <img
          src={heroImg}
          alt="Office interior overlooking the Brahmaputra River in Guwahati"
          className="absolute inset-0 h-full w-full object-cover object-center"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-canvas/70" />
        <div className="container-x relative flex min-h-[calc(100svh-4rem)] flex-col justify-center pb-14 pt-20">
          <p className="eyebrow">Structured Debt · Private Capital · Institutional</p>
          <h1 className="mt-5 max-w-4xl text-balance">
            Private capital for Assam's operating businesses.
          </h1>
          <p className="mt-6 max-w-2xl text-base text-ink/85 md:text-lg">
            Structured debt, working capital, and private growth capital for operating MSMEs.
          </p>

          <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-2">
            <Link
              to="/msmes"
              className="group flex flex-col bg-canvas p-7 transition-colors hover:bg-surface"
            >
              <p className="eyebrow">Track 1 · Businesses</p>
              <h2 className="mt-4 text-2xl">Structured Debt & Growth Capital</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                Business loans, working capital, term loans, structured debt, and private growth
                capital for operating MSMEs.
              </p>
              <span className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Raise Business Capital{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>

            <Link
              to="/investors"
              className="group flex flex-col bg-canvas p-7 transition-colors hover:bg-surface"
            >
              <p className="eyebrow">Track 2 · Investors</p>
              <h2 className="mt-4 text-2xl">Offline Private Mandate Desk</h2>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                Register offline interest in private businesses and assets. All discussions and
                diligence happen offline.
              </p>
              <span className="mt-8 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                Register Offline Investor Interest{" "}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-x py-14">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg">Engagement Protocol</h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Offline · Partner-led
            </span>
          </div>
          <ol className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step) => (
              <li key={step.index} className="bg-canvas p-6">
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent">{step.index}</p>
                <h3 className="mt-3 text-base font-medium">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">The Problem</p>
            <h2 className="mt-3">The Missing Middle</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Assam has over 3.5 lakh registered MSMEs. Only 0.3% ever become medium enterprises.
              The gap isn't ambition — it's access.
            </p>
          </div>
          <div className="mt-8 grid gap-px border border-line bg-line md:grid-cols-3">
            {PROBLEMS.map((item, index) => (
              <div key={item.title} className="bg-canvas p-6">
                <p className="font-mono text-[11px] tracking-[0.14em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 text-lg">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface-2 py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">The Solution</p>
            <h2 className="mt-3">Two Tracks. One Standard of Diligence.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We separate business capital from investor engagement so each track is handled with
              the right process, documentation and risk discipline.
            </p>
          </div>
          <div className="mt-8">
            <FlowDiagram />
          </div>
        </div>
      </section>

      <section className="border-b border-line py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">The Engine</p>
            <h2 className="mt-3">Structured Underwriting. Execution Discipline.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Credit and capital readiness support that strengthens the business before, during and
              after a financing conversation.
            </p>
          </div>
          <div className="mt-8 grid gap-px border border-line bg-line lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="bg-canvas p-6">
                <pillar.icon className="h-6 w-6 text-accent" />
                <h3 className="mt-4 text-lg">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{pillar.short}</p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link
              to="/engine"
              className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-accent"
            >
              Explore the Engine <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x text-center">
          <h2>Structured Capital for Operating Businesses.</h2>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/msmes" className="btn-primary">
              Apply for Capital
            </Link>
            <Link to="/investors" className="btn-secondary">
              Submit Investor EOI
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
