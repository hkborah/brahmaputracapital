import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const NAV = [
  { to: "/msmes", label: "For MSMEs" },
  { to: "/investors", label: "For Investors" },
  { to: "/engine", label: "The Engine" },
  { to: "/about", label: "About" },
  { to: "/resources", label: "Resources" },
] as const;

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
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Brahmaputra Capital" width={40} height={40} className="h-10 w-10" />
          <span className="font-serif text-lg text-white tracking-tight leading-tight">
            Brahmaputra <span className="text-gold">Capital</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-[13px] font-semibold uppercase tracking-[0.12em] text-white/85 hover:text-gold transition-colors"
              activeProps={{ className: "text-gold" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link to="/msmes" className="btn-gold !py-2 !px-5 !text-xs">Apply Now</Link>
          <Link to="/investors" className="btn-outline !py-[7px] !px-5 !text-xs">Investor Login</Link>
        </div>

        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="lg:hidden text-white p-2"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-admiral border-t border-white/10">
          <div className="container-x py-6 flex flex-col gap-4">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="text-sm font-semibold uppercase tracking-[0.14em] text-white/90 py-2"
              >
                {n.label}
              </Link>
            ))}
            <div className="flex flex-col gap-3 pt-3">
              <Link to="/msmes" onClick={() => setOpen(false)} className="btn-gold">Apply Now</Link>
              <Link to="/investors" onClick={() => setOpen(false)} className="btn-outline">Investor Login</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
