import { cn } from "@/lib/utils";

/** The knitted band at the top and bottom of every screen. */
export function KnitBand({ className }: { readonly className?: string }) {
  return <div aria-hidden="true" className={cn("knit h-[22px] shrink-0", className)} />;
}
