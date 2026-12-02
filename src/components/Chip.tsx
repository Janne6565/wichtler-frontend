import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function InfoChip({ icon, children }: { readonly icon: ReactNode; readonly children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface2 px-3 py-[7px] text-sm font-semibold">
      <span className="text-accent">{icon}</span>
      {children}
    </span>
  );
}

type Tone = "open" | "rolled";

/** Status pill: "Offen" with a dot, "Ausgelost" with a check. */
export function StatusChip({
  tone,
  icon,
  children,
  className,
}: {
  readonly tone: Tone;
  readonly icon?: ReactNode;
  readonly children: ReactNode;
  readonly className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-[30px] shrink-0 items-center gap-1.5 rounded-full px-3 text-sm font-bold text-ink",
        tone === "open" ? "bg-accent-soft" : "bg-good-soft",
        className,
      )}
    >
      <span className={tone === "open" ? "text-accent" : "text-good"}>{icon}</span>
      {children}
    </span>
  );
}

export function SectionLabel({
  id,
  children,
  className,
}: {
  readonly id?: string;
  readonly children: ReactNode;
  readonly className?: string;
}) {
  return (
    <h2 id={id} className={cn("m-0 text-[13px] font-bold tracking-[0.08em] text-muted uppercase", className)}>
      {children}
    </h2>
  );
}
