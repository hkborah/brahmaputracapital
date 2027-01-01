import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { INSTITUTIONAL_PARTNERS, PEOPLE } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Brahmaputra Capital" },
      {
        name: "description",
        content:
          "Building Assam's future, one operating business at a time. A Guwahati-based private capital desk with institutional rigour and local roots.",
      },
      { property: "og:title", content: "About — Brahmaputra Capital" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const AT_A_GLANCE = [
  ["Base", "Guwahati, Assam"],
  ["Focus", "Structured debt, private growth capital & MSME credit"],
  ["Model", "Offline, private, partner-led"],
  ["Custody", "Does not hold client funds"],
] as const;

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Building Assam's Future. One Business at a Time."
        accent="Institutional Rigour. Local Roots."
      />

      <section className="border-b border-line py-16">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="eyebrow">Our Story</p>
            <h2 className="mt-3">From the Banks of the Brahmaputra.</h2>
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
              <p>
                Brahmaputra Capital was founded on a simple observation: Assam has ambitious
                businesses and Assam has capital. The two rarely meet.
              </p>
              <p>
                We built an institutional-grade private capital desk to bridge that gap — combining
                metro-standard diligence with an operator's obsession with post-close execution. We
                don't pool funds. We don't take custody. We connect, diligence, structure, and roll
                up our sleeves.
              </p>
              <p>
                Our conviction: the next generation of India's medium enterprises will be built
                here, in the North East, by founders who deserve capital partners who understand
                both national standards and local realities.
              </p>
            </div>
          </div>

          <div className="border border-line bg-surface p-6 md:p-8">
            <p className="eyebrow">At a Glance</p>
            <dl className="mt-5 space-y-4">
              {AT_A_GLANCE.map(([label, value]) => (
                <div key={label} className="border-t border-line pt-4">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-surface-2 py-16">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow">The Team</p>
            <h2 className="mt-3">Founders & Leadership</h2>
          </div>
          <div className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
            {PEOPLE.map((person) => (
              <div key={person.name} className="bg-canvas p-6">
                <div className="flex h-14 w-14 items-center justify-center border border-line bg-surface-2 font-mono text-sm text-accent">
                  {initials(person.name)}
                </div>
                <h3 className="mt-5 text-lg">{person.name}</h3>
                <p className="text-sm text-accent">{person.title}</p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                  {person.cred}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-14">
        <div className="container-x">
          <p className="eyebrow">Ecosystem</p>
          <h2 className="mt-3">Institutional Context</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Organizations active in Assam's MSME, credit and enterprise ecosystem. No formal
            association or endorsement is implied.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {INSTITUTIONAL_PARTNERS.map((name) => (
              <span key={name} className="font-mono text-sm uppercase tracking-[0.1em] text-muted">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 py-16">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-3">Let's Talk.</h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
              Founders, investors, and partners — start with the relevant desk and a senior partner
              will respond within 24–48 business hours.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-ink">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-accent" />
                GS Road, Guwahati, Assam 781005
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-accent" />
                hello@brahmaputracapital.in
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-accent" />
                +91 361 000 0000
              </li>
            </ul>
          </div>
          <div className="border border-line bg-surface p-6 md:p-8">
            <p className="eyebrow">Choose a Desk</p>
            <div className="mt-6 flex flex-col gap-3">
              <Link to="/msmes" className="btn-primary">
                Capital for Businesses
              </Link>
              <Link to="/investors" className="btn-secondary">
                Investor Desk
              </Link>
            </div>
            <p className="mt-6 text-xs leading-relaxed text-muted">
              All engagement is private and conducted offline. Nothing on this website is an offer
              or solicitation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
