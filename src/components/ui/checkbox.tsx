import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Checkbox({
  className,
  ...props
}: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  return (
    <input
      type="checkbox"
      className={cn("h-4 w-4 shrink-0 accent-[var(--accent)]", className)}
      {...props}
    />
  );
}
