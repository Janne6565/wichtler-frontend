import * as RadixDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";

interface DialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly icon: ReactNode;
  readonly iconTone: "accent" | "danger" | "neutral";
  readonly title: string;
  readonly description: ReactNode;
  readonly children?: ReactNode;
  readonly actions: ReactNode;
}

const ICON_TONES = {
  accent: "bg-accent-soft text-accent",
  danger: "bg-danger-soft text-danger",
  neutral: "bg-surface2 text-ink",
} as const;

/** The confirmation card from the design: knit band, icon tile, serif title, actions bottom right. */
export function Dialog({
  open,
  onOpenChange,
  icon,
  iconTone,
  title,
  description,
  children,
  actions,
}: DialogProps) {
  const { t } = useTranslation();
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-40 bg-scrim" />
        <RadixDialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[calc(100vh-32px)] w-[calc(100%-32px)] max-w-[500px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[26px] bg-surface text-ink shadow-[0_30px_60px_-20px_rgba(20,12,8,.6)]">
          <div aria-hidden="true" className="knit h-3" />
          <div className="flex flex-col gap-4 px-7 pt-[26px] pb-7">
            <div className="flex items-start justify-between gap-3">
              <span
                className={cn(
                  "inline-flex size-[52px] items-center justify-center rounded-2xl",
                  ICON_TONES[iconTone],
                )}
              >
                {icon}
              </span>
              <RadixDialog.Close
                aria-label={t("common.close")}
                className="inline-flex size-11 items-center justify-center rounded-xl text-muted"
              >
                <X size={22} aria-hidden />
              </RadixDialog.Close>
            </div>
            <RadixDialog.Title className="m-0 font-serif text-[28px] leading-[1.12] font-semibold">
              {title}
            </RadixDialog.Title>
            <RadixDialog.Description className="m-0 text-base leading-[1.55] text-muted">
              {description}
            </RadixDialog.Description>
            {children}
            <div className="flex flex-wrap justify-end gap-2.5 pt-1.5">{actions}</div>
          </div>
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  );
}
