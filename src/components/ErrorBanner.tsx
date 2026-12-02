import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";

/** Form-level error: bold line, optional muted explanation. */
export function ErrorBanner({ title, children }: { readonly title: string; readonly children?: ReactNode }) {
  return (
    <div
      role="alert"
      className="flex gap-2.5 rounded-[14px] bg-danger-soft px-4 py-3.5 text-[15px] leading-[1.45] text-ink"
    >
      <AlertCircle size={20} className="mt-px shrink-0 text-danger" aria-hidden />
      <div className="flex flex-col gap-1">
        <b className="font-bold">{title}</b>
        {children ? <span className="text-muted">{children}</span> : null}
      </div>
    </div>
  );
}
