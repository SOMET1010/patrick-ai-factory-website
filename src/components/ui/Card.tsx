import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

// Surface card with a subtle border and hover lift.
export function Card({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface p-6 transition-colors",
        className,
      )}
      {...props}
    />
  );
}
