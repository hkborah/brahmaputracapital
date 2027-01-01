import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";
import { FOOTER_LINKS } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <img src={logo} alt="" width={28} height={28} className="h-7 w-7" loading="lazy" />
              <span className="font-mono text-[13px] font-semibold uppercase tracking-[0.14em] text-ink">
                Brahmaputra <span className="text-accent">Capital</span>
              </span>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/80">
              Structured debt, working capital, and private capital advisory for operating MSMEs,
              alongside an offline private desk for investors.
            </p>
            <p className="mt-4 max-w-xl text-xs leading-relaxed text-muted">
              Brahmaputra Capital does not publicly offer, list, or solicit securities or debt
              instruments online. All engagement is private, invitation-led, and conducted offline
              in compliance with the Companies Act, 2013 and applicable SEBI private placement
              regulations. Nothing on this website constitutes an offer, solicitation or invitation
              to subscribe to any security or debt instrument.
            </p>
          </div>

          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-sm text-muted transition-colors hover:text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© 2027 Brahmaputra Capital. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.14em]">Guwahati · Assam · India</p>
        </div>
      </div>
    </footer>
  );
}
