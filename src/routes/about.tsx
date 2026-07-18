import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MapPin, Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import office from "@/assets/office-interior.jpg";
import t1 from "@/assets/team-1.jpg";
import t2 from "@/assets/team-2.jpg";
import t3 from "@/assets/team-3.jpg";
import t4 from "@/assets/team-4.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Brahmaputra Capital" },
      { name: "description", content: "Building Assam's future, one MSME at a time. Institutional rigour with local roots. Meet the team and government partners behind Brahmaputra Capital." },
      { property: "og:title", content: "About — Brahmaputra Capital" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const TEAM = [
  { img: t1, name: "Arjun Bhattacharya", title: "Managing Partner", bio: "20 years across investment banking and private equity in Mumbai and Singapore. Returned to Assam to build the region's institutional capital markets." },
  { img: t2, name: "Priya Deka", title: "Head of Diligence", bio: "Chartered Accountant and former Big Four assurance partner. Led diligence on 40+ mid-market transactions across South Asia." },
  { img: t3, name: "Rajiv Sharma", title: "Operating Partner", bio: "IIT Bombay alumnus and ex-McKinsey. Twenty years scaling manufacturing and consumer businesses across India." },
  { img: t4, name: "Anjali Barua", title: "Head of Value-Add", bio: "Former growth lead at leading consumer internet companies. IIM Bangalore. Drives operational playbooks inside portfolio companies." },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Building Assam's Future. One MSME at a Time."
        accent="Institutional Rigour. Local Roots."
        image={office}
        height="40vh"
      />

      {/* Our Story */}
      <section className="bg-offwhite py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 items-center">
          <div>
            <p className="eyebrow mb-4">Our Story</p>
            <h2>From the Banks of the Brahmaputra.</h2>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                Brahmaputra Capital was founded on a simple observation: Assam has ambitious
                MSMEs and Assam has capital. The two rarely meet.
              </p>
              <p>
                We built an institutional-grade facilitation platform to bridge that gap —
                combining metro-standard diligence with an operator's obsession with post-investment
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
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border-t-4 border-gold shadow-xl">
            <img src={office} alt="Brahmaputra Capital office interior" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-admiral text-white py-24">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">The Team</p>
            <h2 className="!text-gold">Founders & Leadership</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m) => (
              <div key={m.name} className="group rounded-lg overflow-hidden bg-navy border-t-4 border-transparent hover:border-gold transition-colors">
                <div className="aspect-[4/5]">
                  <img src={m.img} alt={m.name} width={768} height={960} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="p-5">
                  <h4 className="!text-white !text-lg">{m.name}</h4>
                  <p className="text-sm text-gold">{m.title}</p>
                  <p className="mt-3 text-xs text-white/65 leading-relaxed">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="bg-offwhite py-20">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-4">Partners</p>
            <h2>Government & Institutional</h2>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-12 gap-y-6 items-center">
            {["Assam Startup", "SIDBI", "FICCI Assam", "CII", "MSME-DI"].map((n) => (
              <span key={n} className="font-serif text-xl text-admiral/70 hover:text-gold transition-colors">
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <ContactSection />
    </>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  return (
    <section className="bg-navy text-white py-24" id="contact">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-4">Contact</p>
          <h2 className="!text-gold">Let's Talk.</h2>
          <p className="mt-4 text-white/75 max-w-md">
            Founders, investors, and partners — reach out and someone senior will respond within 24 hours.
          </p>
          <ul className="mt-8 space-y-4 text-white/85">
            <li className="flex items-start gap-3"><MapPin className="h-5 w-5 text-gold mt-0.5" /> GS Road, Guwahati, Assam 781005</li>
            <li className="flex items-start gap-3"><Mail className="h-5 w-5 text-gold mt-0.5" /> hello@brahmaputracapital.in</li>
            <li className="flex items-start gap-3"><Phone className="h-5 w-5 text-gold mt-0.5" /> +91 361 000 0000</li>
          </ul>
        </div>
        <form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          className="rounded-2xl bg-admiral border border-white/10 p-8 space-y-5"
        >
          {(["name","email","phone"] as const).map((f) => (
            <div key={f}>
              <label className="block text-xs uppercase tracking-[0.14em] text-platinum mb-2">{f}</label>
              <input
                required
                type={f === "email" ? "email" : "text"}
                value={form[f]}
                onChange={(e) => setForm({ ...form, [f]: e.target.value })}
                className="w-full rounded-md bg-navy border border-white/15 px-4 py-3 text-white outline-none focus:border-gold transition-colors"
              />
            </div>
          ))}
          <div>
            <label className="block text-xs uppercase tracking-[0.14em] text-platinum mb-2">Message</label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full rounded-md bg-navy border border-white/15 px-4 py-3 text-white outline-none focus:border-gold transition-colors resize-none"
            />
          </div>
          <button type="submit" className="btn-gold w-full">{sent ? "Thank you — we'll be in touch" : "Send Message"}</button>
        </form>
      </div>
    </section>
  );
}
