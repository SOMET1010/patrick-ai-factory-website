import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

// Vertical rhythm wrapper for page sections.
export function Section({
  className,
  ...props
}: ComponentPropsWithoutRef<"section">) {
  return <section className={cn("py-16 sm:py-24", className)} {...props} />;
}
