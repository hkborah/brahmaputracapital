import { createFileRoute } from "@tanstack/react-router";
import { Download, BookOpen, FileText, BarChart3, Calendar, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";

export const Route = createFileRoute("/resources")({
  head: () => ({
    meta: [
      { title: "Resources — Playbooks, Guides & Insights | Brahmaputra Capital" },
      { name: "description", content: "The MSME Governance Playbook, equity diligence guide, CCPS explainer, and the quarterly State of Assam MSME Report." },
      { property: "og:title", content: "Resources — Brahmaputra Capital" },
      { property: "og:url", content: "/resources" },
    ],
    links: [{ rel: "canonical", href: "/resources" }],
  }),
  component: ResourcesPage,
});

const FEATURED = [
  { icon: BookOpen, title: "The MSME Governance Playbook", body: "A practical guide to audit, board and MIS discipline for growing companies.", cta: "Download PDF" },
  { icon: FileText, title: "How to Prepare for Equity Diligence", body: "Everything founders need to know before entering a diligence process.", cta: "Read Guide" },
  { icon: BarChart3, title: "Understanding CCPS", body: "Compulsorily Convertible Preference Shares explained for founders and investors.", cta: "Read Explainer" },
  { icon: BarChart3, title: "State of Assam MSME Report", body: "Quarterly data on registrations, funding, and sectoral velocity.", cta: "Download Q3 2026" },
];

const POSTS = [
  { title: "Why the Missing Middle Persists — and How We Fix It", excerpt: "Structural drivers behind Assam's 0.3% conversion rate from micro to medium.", date: "Nov 2026" },
  { title: "Governance is the Real Alpha", excerpt: "Why post-investment discipline delivers more return than entry valuation.", date: "Oct 2026" },
  { title: "Deploying AI Inside a Family-Run Business", excerpt: "A field note from a portfolio company's twelve-month automation journey.", date: "Sep 2026" },
];

const EVENTS = [
  { d: "12", m: "Dec", title: "Guwahati Pitch Day · Winter Cohort", loc: "Hotel Radisson Blu, Guwahati" },
  { d: "22", m: "Jan", title: "Family Office Roundtable", loc: "Private · By invitation" },
  { d: "08", m: "Feb", title: "Founder Fundamentals · Diligence Ready", loc: "Virtual · 3:00 PM IST" },
];

function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Resources for Growth."
        accent="Knowledge. Tools. Insights."
      />

      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Featured</p>
            <h2>Playbooks & Guides</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {FEATURED.map((f) => (
              <div key={f.title} className="card-light flex flex-col">
                <f.icon className="h-8 w-8 text-gold" />
                <h3 className="mt-5 !text-xl">{f.title}</h3>
                <p className="mt-3 text-muted-foreground text-sm flex-1">{f.body}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.12em] text-admiral hover:text-gold transition-colors">
                  <Download className="h-4 w-4" /> {f.cta}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-admiral text-white py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Insights</p>
            <h2 className="!text-gold">From the Blog</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {POSTS.map((p) => (
              <article key={p.title} className="card-institutional flex flex-col">
                <p className="text-xs uppercase tracking-[0.16em] text-gold">{p.date}</p>
                <h3 className="mt-3 !text-white !text-lg">{p.title}</h3>
                <p className="mt-3 text-sm text-white/70 flex-1">{p.excerpt}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold hover:underline">
                  Read <ArrowRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Upcoming</p>
            <h2>Events & Pitch Days</h2>
          </div>
          <div className="mt-10 grid gap-4">
            {EVENTS.map((e) => (
              <div key={e.title} className="flex items-center gap-6 rounded-lg bg-white border border-border p-5 hover:border-gold transition-colors">
                <div className="flex flex-col items-center justify-center w-16 h-16 rounded bg-admiral text-white">
                  <span className="font-serif text-2xl leading-none">{e.d}</span>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-gold mt-0.5">{e.m}</span>
                </div>
                <div className="flex-1">
                  <h4 className="!text-base text-admiral">{e.title}</h4>
                  <p className="text-sm text-muted-foreground">{e.loc}</p>
                </div>
                <Calendar className="h-5 w-5 text-gold hidden sm:block" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
