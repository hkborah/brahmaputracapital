const BUSINESS_TRACK = [
  "Business loans and working capital",
  "Term loans and CapEx facilities",
  "Structured / mezzanine debt",
  "Private growth capital",
];

const INVESTOR_TRACK = [
  "Offline Expression of Interest (EOI)",
  "Private partner call",
  "Offline diligence and discussion",
  "No public listings or online subscriptions",
];

export function FlowDiagram() {
  return (
    <div className="grid gap-px border border-line bg-line lg:grid-cols-2">
      <article className="bg-canvas p-6 md:p-8">
        <p className="eyebrow">Track 1 · Businesses</p>
        <h3 className="mt-4 text-2xl">Structured Debt & Institutional Credit</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Working capital, term loans, and structured facilities for operating businesses.
        </p>
        <ul className="mt-6 space-y-3 text-sm text-ink">
          {BUSINESS_TRACK.map((item) => (
            <li key={item} className="flex gap-3 border-t border-line pt-3">
              <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>

      <article className="bg-canvas p-6 md:p-8">
        <p className="eyebrow">Track 2 · Investors</p>
        <h3 className="mt-4 text-2xl">Offline Private Mandate Desk</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Curated, offline investor engagement for private businesses and assets.
        </p>
        <ul className="mt-6 space-y-3 text-sm text-ink">
          {INVESTOR_TRACK.map((item) => (
            <li key={item} className="flex gap-3 border-t border-line pt-3">
              <span className="mt-2 h-1 w-1 shrink-0 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>

      <p className="bg-canvas p-6 text-xs leading-relaxed text-muted md:p-8 lg:col-span-2">
        Brahmaputra Capital does not take custody of funds and does not operate a public lending or
        investment marketplace. All engagement is private and conducted offline.
      </p>
    </div>
  );
}
