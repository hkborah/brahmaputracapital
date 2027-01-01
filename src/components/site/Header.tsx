import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { NAV } from "@/lib/content";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-admiral/95 backdrop-blur border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="container-x flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo} alt="" width={40} height={40} className="h-10 w-10" />
          <span className="font-serif text-lg tracking-tight leading-tight text-white">
            Brahmaputra <span className="text-gold">Capital</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/85 transition-colors hover:text-gold"
              activeProps={{ className: "text-gold" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link to="/msmes" className="btn-gold !px-5 !py-2 !text-xs">
            Apply for Capital
          </Link>
          <Link to="/investors" className="btn-outline !px-5 !py-[7px] !text-xs">
            Investor EOI
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="p-2 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-admiral lg:hidden">
          <div className="container-x flex flex-col gap-4 py-6">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-semibold uppercase tracking-[0.14em] text-white/90"
              >
                {n.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-3">
              <Link to="/msmes" onClick={() => setOpen(false)} className="btn-gold">
                Apply for Capital
              </Link>
              <Link to="/investors" onClick={() => setOpen(false)} className="btn-outline">
                Investor EOI
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
