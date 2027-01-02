import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { PersonPortrait } from "@/components/site/PersonPortrait";
import { CASES, PEOPLE, PILLARS } from "@/lib/content";

export const Route = createFileRoute("/engine")({
  head: () => ({
    meta: [
      { title: "The Engine - Structured Underwriting Desk | Brahmaputra Capital" },
      {
        name: "description",
        content:
          "Credit, diligence and operating specialists supporting businesses through underwriting, structuring and post-disbursement reporting.",
      },
      { property: "og:title", content: "The Engine - Brahmaputra Capital" },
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

      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Three Pillars</p>
            <h2>How We Support Businesses</h2>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div key={pillar.title} className="card-light">
                <pillar.icon className="h-9 w-9 text-gold" />
                <h3 className="mt-5 !text-xl">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{pillar.long}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-admiral py-24 text-white">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Expert Panel</p>
            <h2 className="!text-gold">Operators. Not Observers.</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PEOPLE.map((person) => (
              <div key={person.name} className="card-institutional">
                {person.photo ? (
                  <PersonPortrait
                    name={person.name}
                    title={person.title}
                    photo={person.photo}
                    fallback={person.monogram}
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center border border-gold/40 bg-admiral font-serif text-lg text-gold">
                    {initials(person.name)}
                  </div>
                )}
                <h3 className="mt-4 !text-white !text-base">{person.name}</h3>
                <p className="text-sm text-gold">{person.title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.1em] text-white/55">
                  {person.cred}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Case Studies</p>
            <h2>Signal, Not Noise.</h2>
            <p className="mt-5 text-muted-foreground">
              Anonymised historical outcomes from operating businesses. Not a projection of future
              results.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {CASES.map((item) => (
              <div key={item.sector} className="card-light">
                <p className="eyebrow">{item.sector}</p>
                <div className="mt-3 font-serif text-5xl text-gold-deep">{item.metric}</div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
