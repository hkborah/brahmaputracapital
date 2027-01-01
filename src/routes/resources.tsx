import { createFileRoute } from "@tanstack/react-router";
import { Calendar } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { EVENTS, FEATURED, POSTS } from "@/lib/content";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Brahmaputra Capital" },
      {
        name: "description",
        content:
          "Debt readiness checklist, working capital primer, structured credit explainer and the quarterly State of Assam MSME Report.",
      },
      { property: "og:title", content: "Resources — Brahmaputra Capital" },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: ResourcesPage,
});

function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Private Capital Resources."
        accent="Knowledge. Discipline. Diligence."
      />

      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Featured</p>
            <h2>Playbooks & Guides</h2>
            <p className="mt-5 text-muted-foreground">
              Resources are shared privately with registered businesses and mandates on request.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {FEATURED.map((resource) => (
              <div key={resource.title} className="card-light flex flex-col">
                <resource.icon className="h-8 w-8 text-gold" />
                <h3 className="mt-5 !text-xl">{resource.title}</h3>
                <p className="mt-3 flex-1 text-muted-foreground text-sm leading-relaxed">
                  {resource.body}
                </p>
                <span className="mt-6 text-sm font-semibold uppercase tracking-[0.12em] text-gold-deep">
                  {resource.cta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-admiral py-24 text-white">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Insights</p>
            <h2 className="!text-gold">From the Desk</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {POSTS.map((post) => (
              <article key={post.title} className="card-institutional flex flex-col">
                <p className="text-xs uppercase tracking-[0.16em] text-gold">{post.date}</p>
                <h3 className="mt-3 !text-white !text-lg">{post.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-white/70">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Upcoming</p>
            <h2>Events & Roundtables</h2>
          </div>
          <div className="mt-10 grid gap-4">
            {EVENTS.map((event) => (
              <div
                key={event.title}
                className="flex items-center gap-6 rounded-lg border border-border bg-white p-5 transition-colors hover:border-gold"
              >
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded bg-admiral text-white">
                  <span className="font-serif text-2xl leading-none text-gold">{event.d}</span>
                  <span className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-gold">
                    {event.m}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="!text-base text-admiral">{event.title}</h3>
                  <p className="text-sm text-muted-foreground">{event.loc}</p>
                </div>
                <Calendar className="hidden h-5 w-5 text-gold sm:block" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
