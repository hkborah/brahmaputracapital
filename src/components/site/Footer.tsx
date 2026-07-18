import { Link } from "@tanstack/react-router";
import { Linkedin, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="bg-admiral text-white/80">
      <div className="container-x py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <img src={logo} alt="" width={40} height={40} className="h-10 w-10" loading="lazy" />
              <span className="font-serif text-lg text-white">
                Brahmaputra <span className="text-gold">Capital</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60 max-w-xs">
              Assam's first direct-equity platform for revenue-generating MSMEs. Connecting local
              capital to local enterprise.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a href="#" aria-label="LinkedIn" className="text-white/60 hover:text-gold transition-colors"><Linkedin className="h-5 w-5" /></a>
              <a href="#" aria-label="Twitter" className="text-white/60 hover:text-gold transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" aria-label="YouTube" className="text-white/60 hover:text-gold transition-colors"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>

          <FooterCol title="Quick Links" items={[
            { to: "/about", label: "About" },
            { to: "/legal", label: "Contact" },
            { to: "/resources", label: "Resources" },
            { to: "/resources", label: "Blog" },
          ]} />
          <FooterCol title="For MSMEs" items={[
            { to: "/msmes", label: "Apply Now" },
            { to: "/msmes", label: "Eligibility" },
            { to: "/msmes", label: "FAQ" },
          ]} />
          <FooterCol title="For Investors" items={[
            { to: "/investors", label: "Deal Flow" },
            { to: "/investors", label: "Family Office" },
            { to: "/investors", label: "Anchor Corner" },
          ]} />
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="text-xs text-white/50">© 2026 Brahmaputra Capital. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/50">
            <Link to="/legal" className="hover:text-gold">Privacy Policy</Link>
            <Link to="/legal" className="hover:text-gold">Terms of Service</Link>
            <Link to="/legal" className="hover:text-gold">SEBI Disclaimer</Link>
            <Link to="/legal" className="hover:text-gold">Data Protection</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{title}</h4>
      <ul className="mt-5 space-y-3 text-sm text-white/70">
        {items.map((it, i) => (
          <li key={i}>
            <Link to={it.to} className="hover:text-gold transition-colors">{it.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
