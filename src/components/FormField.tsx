import { AlertCircle } from "lucide-react";
import type { ReactNode } from "react";

interface FormFieldProps {
  readonly id: string;
  readonly label: ReactNode;
  readonly hint?: ReactNode;
  readonly error?: string | null;
  readonly children: ReactNode;
}

/** Label, control, then either the error (announced) or a quiet hint. */
export function FormField({ id, label, hint, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[15px] font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <p
          role="alert"
          id={`${id}-error`}
          className="m-0 flex items-start gap-2 text-sm leading-[1.45] text-danger"
        >
          <AlertCircle size={18} className="mt-px shrink-0" aria-hidden />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="m-0 text-sm text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const inputClass =
  "h-[52px] w-full rounded-xl border-[1.5px] border-line bg-surface px-4 text-[17px] text-ink aria-invalid:border-danger";

export const textareaClass =
  "w-full resize-y rounded-[14px] border-[1.5px] border-line bg-bg px-4 py-3.5 text-base leading-normal text-ink";
