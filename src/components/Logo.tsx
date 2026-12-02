import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

/** The Wichtler mark: a candle flame. A brand glyph, so drawn here rather than taken from lucide. */
export function FlameMark({ size = 22, className }: { readonly size?: number; readonly className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 .3 1.7 1.2 2.5 2 2.5C11 8 11.5 5.5 12 3z" />
    </svg>
  );
}

export function Logo({ large = false }: { readonly large?: boolean }) {
  const { t } = useTranslation();
  return (
    <span className="flex items-center gap-2 text-ink">
      <FlameMark size={large ? 26 : 22} className="text-accent" />
      <span
        className={cn(
          "font-serif font-semibold italic tracking-[-0.01em]",
          large ? "text-[28px]" : "text-[22px]",
        )}
      >
        {t("common.appName")}
      </span>
    </span>
  );
}
