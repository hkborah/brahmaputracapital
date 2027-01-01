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

      <section className="border-b border-line py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Featured</p>
            <h2 className="mt-3">Playbooks & Guides</h2>
            <p className="mt-4 text-sm text-muted">
              Resources are shared privately with registered businesses and mandates on request.
            </p>
          </div>
          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2">
            {FEATURED.map((resource) => (
              <div key={resource.title} className="flex flex-col bg-canvas p-6">
                <resource.icon className="h-6 w-6 text-accent" />
                <h3 className="mt-4 text-lg">{resource.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{resource.body}</p>
                <span className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                  {resource.cta}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface-2 py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Insights</p>
            <h2 className="mt-3">From the Desk</h2>
          </div>
          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3">
            {POSTS.map((post) => (
              <article key={post.title} className="flex flex-col bg-canvas p-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {post.date}
                </p>
                <h3 className="mt-3 text-lg">{post.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow">Upcoming</p>
            <h2 className="mt-3">Events & Roundtables</h2>
          </div>
          <div className="mt-10 grid gap-px border border-line bg-line">
            {EVENTS.map((event) => (
              <div key={event.title} className="flex items-center gap-5 bg-canvas p-5">
                <div className="flex h-14 w-14 shrink-0 flex-col items-center justify-center border border-line bg-surface-2">
                  <span className="font-mono text-lg leading-none text-accent">{event.d}</span>
                  <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                    {event.m}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-base">{event.title}</h3>
                  <p className="text-sm text-muted">{event.loc}</p>
                </div>
                <Calendar className="hidden h-4 w-4 text-accent sm:block" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
