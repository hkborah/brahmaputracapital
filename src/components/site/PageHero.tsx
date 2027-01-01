import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  accent,
  subtitle,
  cta,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  subtitle?: string;
  cta?: ReactNode;
}) {
  return (
    <section className="border-b border-line bg-canvas">
      <div className="container-x pb-14 pt-32 md:pb-20 md:pt-40">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-5 max-w-4xl text-balance">
          {title}
          {accent && (
            <>
              <br />
              <span className="text-accent">{accent}</span>
            </>
          )}
        </h1>
        {subtitle && <p className="mt-6 max-w-2xl text-base text-muted md:text-lg">{subtitle}</p>}
        {cta && <div className="mt-9 flex flex-wrap gap-3">{cta}</div>}
      </div>
    </section>
  );
}
