import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

// Small status/label pill.
export function Badge({
  className,
  ...props
}: ComponentPropsWithoutRef<"span">) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
