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

      <section className="bg-offwhite py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="eyebrow mb-4">Our Story</p>
            <h2>From the Banks of the Brahmaputra.</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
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

          <div className="rounded-2xl border-t-4 border-gold bg-white p-8 shadow-[0_10px_40px_-12px_rgba(10,22,40,0.15)]">
            <p className="eyebrow mb-4">At a Glance</p>
            <dl className="space-y-4">
              {AT_A_GLANCE.map(([label, value]) => (
                <div key={label} className="border-t border-border pt-4">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="mt-1 text-sm text-admiral">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-admiral py-24 text-white">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">The Team</p>
            <h2 className="!text-gold">Founders & Leadership</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PEOPLE.map((person) => (
              <div key={person.name} className="card-institutional">
                <div className="flex h-14 w-14 items-center justify-center border border-gold/40 bg-admiral font-serif text-lg text-gold">
                  {initials(person.name)}
                </div>
                <h3 className="mt-5 !text-white !text-lg">{person.name}</h3>
                <p className="text-sm text-gold">{person.title}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.1em] text-white/55">
                  {person.cred}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-white/65">{person.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-offwhite py-20">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Ecosystem</p>
            <h2>Institutional Context</h2>
            <p className="mt-5 text-muted-foreground">
              Organizations active in Assam's MSME, credit and enterprise ecosystem. No formal
              association or endorsement is implied.
            </p>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-12 gap-y-6">
            {INSTITUTIONAL_PARTNERS.map((name) => (
              <span key={name} className="font-serif text-xl text-admiral/70">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 bg-navy py-24 text-white">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">Contact</p>
            <h2 className="!text-gold">Let's Talk.</h2>
            <p className="mt-5 max-w-md text-white/75">
              Founders, investors, and partners — start with the relevant desk and a senior partner
              will respond within 24–48 business hours.
            </p>
            <ul className="mt-8 space-y-4 text-white/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-gold" />
                GS Road, Guwahati, Assam 781005
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-gold" />
                hello@brahmaputracapital.in
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-gold" />
                +91 361 000 0000
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-gold/40 bg-admiral p-8">
            <p className="eyebrow mb-4">Choose a Desk</p>
            <div className="flex flex-col gap-3">
              <Link to="/msmes" className="btn-gold">
                Capital for Businesses
              </Link>
              <Link to="/investors" className="btn-outline">
                Investor Desk
              </Link>
            </div>
            <p className="mt-6 text-xs leading-relaxed text-white/60">
              All engagement is private and conducted offline. Nothing on this website is an offer
              or solicitation.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
