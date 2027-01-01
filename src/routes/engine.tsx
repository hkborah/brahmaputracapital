import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { CASES, PEOPLE, PILLARS } from "@/lib/content";

export const Route = createFileRoute("/engine")({
  head: () => ({
    meta: [
      { title: "The Engine — Structured Underwriting Desk | Brahmaputra Capital" },
      {
        name: "description",
        content:
          "Credit, diligence and operating specialists supporting businesses through underwriting, structuring and post-disbursement reporting.",
      },
      { property: "og:title", content: "The Engine — Brahmaputra Capital" },
      { property: "og:url", content: "/engine" },
    ],
    links: [{ rel: "canonical", href: "/engine" }],
  }),
  component: EnginePage,
});

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function EnginePage() {
  return (
    <>
      <PageHero
        eyebrow="The Engine"
        title="The Engine."
        accent="Structured Underwriting. Execution Discipline."
        subtitle="Credit, diligence and operating specialists supporting businesses through underwriting, structuring and post-disbursement reporting."
      />

      <section className="border-b border-line py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Three Pillars</p>
            <h2 className="mt-3">How We Support Businesses</h2>
          </div>
          <div className="mt-10 grid gap-px border border-line bg-line lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="bg-canvas p-6">
                <pillar.icon className="h-6 w-6 text-accent" />
                <h3 className="mt-4 text-lg">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{pillar.long}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface-2 py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Expert Panel</p>
            <h2 className="mt-3">Operators. Not Observers.</h2>
          </div>
          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {PEOPLE.map((person) => (
              <div key={person.name} className="bg-canvas p-6">
                <div className="flex h-14 w-14 items-center justify-center border border-line bg-surface-2 font-mono text-sm text-accent">
                  {initials(person.name)}
                </div>
                <h3 className="mt-4 text-base">{person.name}</h3>
                <p className="text-sm text-accent">{person.title}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {person.cred}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Case Studies</p>
            <h2 className="mt-3">Signal, Not Noise.</h2>
            <p className="mt-4 text-sm text-muted">
              Anonymised historical outcomes from operating businesses. Not a projection of future
              results.
            </p>
          </div>
          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
            {CASES.map((item) => (
              <div key={item.sector} className="bg-canvas p-6">
                <p className="eyebrow">{item.sector}</p>
                <div className="mt-3 font-mono text-4xl text-accent">{item.metric}</div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
