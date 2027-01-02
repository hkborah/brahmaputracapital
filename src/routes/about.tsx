import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { PersonPortrait } from "@/components/site/PersonPortrait";
import { PEOPLE } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About - Brahmaputra Capital" },
      {
        name: "description",
        content:
          "Building Assam's future, one operating business at a time. A Guwahati-based private capital desk with institutional rigour and local roots.",
      },
      { property: "og:title", content: "About - Brahmaputra Capital" },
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
        <div className="container-x">
          <p className="eyebrow mb-4">Our Story</p>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div>
              <h2>From the Banks of the Brahmaputra.</h2>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  Brahmaputra Capital was founded on a simple observation: Assam has ambitious
                  businesses and Assam has capital. The two rarely meet.
                </p>
                <p>
                  We built an institutional-grade private capital desk to bridge that gap -
                  combining metro-standard diligence with an operator's obsession with post-close
                  execution. We don't pool funds. We don't take custody. We connect, diligence,
                  structure, and roll up our sleeves.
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

      <section id="contact" className="scroll-mt-24 bg-[#0B0F14] py-24 text-white">
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4">Contact</p>
            <h2 className="!text-gold">Let's Talk.</h2>
            <p className="mt-5 text-white/70">
              Founders, investors, and partners - start with the relevant desk and a senior partner
              will respond within 24–48 business hours.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-none border border-white/10 bg-white/10 lg:grid-cols-12">
            <div className="bg-[#121821] p-7 md:p-10 lg:col-span-5">
              <p className="font-terminal text-[11px] uppercase tracking-[0.14em] text-gold">
                01 // GUWAHATI DESK
              </p>
              <h3 className="mt-4 font-sans !text-2xl font-semibold tracking-tight !text-white">
                Registered Office
              </h3>
              <address className="mt-5 font-sans text-base not-italic leading-relaxed text-[#E6EDF3]">
                58, Jayanagar Rd, Jaya Nagar
                <br />
                Six Mile, Guwahati
                <br />
                Assam 781022, India
              </address>

              <dl className="mt-8">
                <div className="flex items-start justify-between gap-4 border-t border-white/10 py-4">
                  <dt className="font-terminal text-[11px] uppercase tracking-[0.14em] text-white/50">
                    EMAIL
                  </dt>
                  <dd className="text-right font-sans text-sm text-[#E6EDF3]">
                    <a
                      href="mailto:info@brahmaputracapital.com"
                      className="transition-colors hover:text-gold"
                    >
                      info@brahmaputracapital.com
                    </a>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 border-t border-white/10 py-4">
                  <dt className="font-terminal text-[11px] uppercase tracking-[0.14em] text-white/50">
                    PROTOCOL
                  </dt>
                  <dd className="text-right font-sans text-sm text-[#E6EDF3]">
                    By Prior Appointment Only
                  </dd>
                </div>
              </dl>

              <a
                href="https://maps.app.goo.gl/RtSvE3Sh1B6F772p9"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 font-terminal text-[11px] uppercase tracking-[0.14em] text-gold transition-colors hover:text-[#E6EDF3]"
              >
                {"Open in Google Maps ->"}
              </a>
            </div>

            <div className="bg-[#121821] lg:col-span-7">
              <iframe
                title="Map of Brahmaputra Capital office in Guwahati"
                src="https://maps.google.com/maps?q=58%2C%20Jayanagar%20Rd%2C%20Jaya%20Nagar%2C%20Six%20Mile%2C%20Guwahati%2C%20Assam%20781022&output=embed"
                className="h-[320px] min-h-[320px] w-full opacity-85 transition-opacity duration-300 hover:opacity-100 lg:h-full"
                style={{
                  filter:
                    "invert(92%) hue-rotate(180deg) saturate(85%) brightness(92%) contrast(92%)",
                }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
