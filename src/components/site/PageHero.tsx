import type { ReactNode } from "react";
import heroImg from "@/assets/hero-office.jpg";

export function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  cta,
  image,
  height = "60vh",
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  cta?: ReactNode;
  image?: string;
  height?: string;
}) {
  return (
    <section
      className="relative flex items-center bg-admiral text-white"
      style={{ minHeight: height }}
    >
      <img
        src={image ?? heroImg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-admiral/70" />
      <div className="absolute top-24 left-0 h-1 w-24 bg-gold" />
      <div className="container-x relative z-10 py-24">
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="!text-white max-w-3xl">
          {title}
          {accent && (
            <>
              <br />
              <span className="text-gold">{accent}</span>
            </>
          )}
        </h1>
        {subtitle && (
          <p className="mt-6 max-w-2xl text-base text-white/80 md:text-lg">{subtitle}</p>
        )}
        {cta && <div className="mt-8 flex flex-wrap gap-4">{cta}</div>}
      </div>
    </section>
  );
}
