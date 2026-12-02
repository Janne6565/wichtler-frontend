import { Loader2 } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "outline"
  | "ink"
  | "inkOutline"
  | "danger"
  | "dangerOutline"
  | "ghost";
export type ButtonSize = "md" | "lg" | "xl";

export const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent shadow-card border-0",
  outline: "border-[1.5px] border-line bg-surface text-ink",
  ink: "bg-ink text-bg border-0",
  inkOutline: "border-[1.5px] border-ink bg-transparent text-ink",
  danger: "bg-danger text-on-danger border-0",
  dangerOutline: "border-[1.5px] border-danger bg-transparent text-danger",
  ghost: "bg-transparent text-muted border-0 underline underline-offset-3",
};

export const buttonSizes: Record<ButtonSize, string> = {
  md: "h-12 rounded-xl px-5 text-base",
  lg: "h-14 rounded-2xl px-6 text-lg",
  xl: "h-[60px] rounded-[18px] px-6 text-[19px]",
};

export const buttonBase =
  "inline-flex items-center justify-center gap-2 font-bold no-underline transition-opacity disabled:opacity-45";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
  readonly loading?: boolean;
  readonly icon?: ReactNode;
}

/** Disabled while `loading`; shows a spinner in place of the icon so the width barely moves. */
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  disabled,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonBase, buttonVariants[variant], buttonSizes[size], className)}
      {...rest}
    >
      {loading ? <Loader2 size={20} className="animate-spin" aria-hidden /> : icon}
      {children}
    </button>
  );
}
