import { Link } from "@tanstack/react-router";
import { Linkedin, Twitter, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";
import { FOOTER_LINKS } from "@/lib/content";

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
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Structured debt, working capital, and private capital advisory for operating MSMEs,
              alongside an offline private desk for investors.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/45">
              Brahmaputra Capital does not publicly offer, list, or solicit securities or debt
              instruments online. All engagement is private, invitation-led and conducted offline in
              compliance with the Companies Act, 2013 and applicable SEBI private placement
              regulations.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <span title="LinkedIn - coming soon" className="text-white/60">
                <Linkedin className="h-5 w-5" />
              </span>
              <span title="Twitter - coming soon" className="text-white/60">
                <Twitter className="h-5 w-5" />
              </span>
              <span title="YouTube - coming soon" className="text-white/60">
                <Youtube className="h-5 w-5" />
              </span>
            </div>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                {group.title}
              </h4>
              <ul className="mt-5 space-y-3 text-sm text-white/70">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className="transition-colors hover:text-gold">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
          <p className="text-xs text-white/50">© 2027 Brahmaputra Capital. All rights reserved.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/50">
            <Link to="/legal" className="hover:text-gold">
              Privacy Policy
            </Link>
            <Link to="/legal" className="hover:text-gold">
              Terms of Service
            </Link>
            <Link to="/legal" className="hover:text-gold">
              SEBI Disclaimer
            </Link>
            <Link to="/legal" className="hover:text-gold">
              Data Protection
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
