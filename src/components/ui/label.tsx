import type { LabelHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Label({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "mb-2 block font-mono text-[11px] uppercase tracking-[0.14em] text-muted",
        className,
      )}
      {...props}
    />
  );
}
