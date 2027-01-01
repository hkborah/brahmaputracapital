import { Button } from "@/components/ui/button";

export function ReceiptCard({
  kind,
  refId,
  submittedAt,
  onReset,
}: {
  kind: "msme" | "investor";
  refId: string;
  submittedAt: string;
  onReset?: () => void;
}) {
  const label = kind === "msme" ? "business capital diagnostic" : "investor mandate interest";
  const formatted = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(submittedAt));

  return (
    <div className="panel p-6 md:p-8" role="status" aria-live="polite" aria-atomic="true">
      <p className="eyebrow">Request logged</p>
      <h3 className="mt-3 text-2xl">Your {label} has been received.</h3>

      <div className="mt-6 border border-line bg-surface-2 p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Reference ID</p>
        <p className="mt-2 font-mono text-2xl tracking-[0.08em] text-accent">{refId}</p>
        <p className="mt-3 font-mono text-[11px] text-muted">Submitted {formatted}</p>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-muted">
        This inquiry has been logged with the Brahmaputra Capital Private Desk. A partner will
        respond within 24–48 business hours.
      </p>

      {onReset && (
        <div className="mt-6">
          <Button variant="secondary" onClick={onReset}>
            Submit another request
          </Button>
        </div>
      )}
    </div>
  );
}
