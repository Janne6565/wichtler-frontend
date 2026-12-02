import { AlertCircle, Check, Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { textareaClass } from "@/components/FormField";
import { cn } from "@/lib/utils";
import { useWishEditorLogic } from "./useWishEditorLogic";

interface WishEditorProps {
  readonly sessionId: string;
  readonly savedWish: string | null | undefined;
  /** Without its own card and title, for the collapsible on the assignment screen. */
  readonly bare?: boolean;
}

export function WishEditor({ sessionId, savedWish, bare = false }: WishEditorProps) {
  const { t } = useTranslation();
  const logic = useWishEditorLogic(sessionId, savedWish);
  const status = logic.failed ? "failed" : logic.dirty ? "dirty" : "saved";
  const body = (
    <div className={cn("flex flex-col gap-3", !bare && "px-5 pt-[18px] pb-5 lg:px-7 lg:pt-6 lg:pb-7")}>
      <div className="flex items-baseline justify-between">
        {bare ? (
          <span />
        ) : (
          <h2 id="wish-title" className="m-0 font-serif text-[22px] font-semibold lg:text-[28px]">
            {t("wish.title")}
          </h2>
        )}
        <span className="text-[13px] text-muted">
          {t("wish.counter", { count: logic.count, max: logic.max })}
        </span>
      </div>
      <label htmlFor={`wish-${sessionId}`} className="text-sm leading-[1.45] text-muted">
        {t("wish.hint")}
      </label>
      <textarea
        id={`wish-${sessionId}`}
        rows={6}
        maxLength={logic.max}
        value={logic.value}
        onChange={(event) => logic.onChange(event.target.value)}
        className={cn(textareaClass, "min-h-[150px] lg:min-h-[220px] lg:text-[17px] lg:leading-[1.6]")}
      />
      <div className="flex items-center justify-between gap-3">
        <span
          aria-live="polite"
          className={cn(
            "inline-flex items-center gap-1.5 text-sm font-semibold",
            status === "saved" ? "text-good" : status === "failed" ? "text-danger" : "text-muted",
          )}
        >
          {status === "saved" ? <Check size={16} strokeWidth={2.2} aria-hidden /> : null}
          {status === "dirty" ? <Pencil size={16} strokeWidth={2.2} aria-hidden /> : null}
          {status === "failed" ? <AlertCircle size={16} strokeWidth={2.2} aria-hidden /> : null}
          {status === "saved"
            ? t("wish.saved")
            : status === "dirty"
              ? t("wish.unsaved")
              : t("errors.generic")}
        </span>
        <Button onClick={logic.onSave} loading={logic.saving} disabled={!logic.dirty} className="h-[46px]">
          {t("wish.save")}
        </Button>
      </div>
    </div>
  );
  if (bare) return body;
  return (
    <section
      aria-labelledby="wish-title"
      className="overflow-hidden rounded-[22px] border border-line bg-surface"
    >
      <div aria-hidden="true" className="knit h-2.5" />
      {body}
    </section>
  );
}
