import { useTranslation } from "react-i18next";
import type { AdminSessionDetailDto } from "@/api/generated/model";
import { Button } from "@/components/Button";
import { SectionLabel } from "@/components/Chip";
import { ErrorBanner } from "@/components/ErrorBanner";
import { FormField, inputClass } from "@/components/FormField";
import { formatBudget, formatShortDateTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { AdminShell, BackLink } from "./AdminShell";
import { useSessionFormLogic } from "./useSessionFormLogic";

const fieldClass = cn(inputClass, "bg-bg");

function Optional() {
  const { t } = useTranslation();
  return <span className="font-medium text-muted">{t("sessionForm.optional")}</span>;
}

function SelfSwitch({
  checked,
  disabled,
  onChange,
}: {
  readonly checked: boolean;
  readonly disabled: boolean;
  readonly onChange: (next: boolean) => void;
}) {
  const { t } = useTranslation();
  return (
    <label
      htmlFor="session-self"
      className={cn(
        "flex items-center justify-between gap-[18px] rounded-2xl bg-surface2 px-5 py-[18px]",
        disabled ? "opacity-70" : "cursor-pointer",
      )}
    >
      <span className="flex flex-col gap-1">
        <span className="text-base font-bold">{t("sessionForm.selfTitle")}</span>
        <span className="text-sm leading-[1.45] text-muted">
          {disabled
            ? t("sessionForm.selfLocked")
            : checked
              ? t("sessionForm.selfOn")
              : t("sessionForm.selfOff")}
        </span>
      </span>
      <span className="relative h-8 w-14 shrink-0">
        <input
          id="session-self"
          type="checkbox"
          role="switch"
          aria-checked={checked}
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
          className="peer absolute inset-0 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full transition-colors",
            checked ? "bg-accent" : "bg-line",
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute top-1 left-1 size-6 rounded-full bg-[#FFF8EE] shadow-[0_1px_3px_rgba(0,0,0,.3)] transition-transform",
            checked && "translate-x-6",
          )}
        />
      </span>
    </label>
  );
}

export function SessionFormPage({ existing }: { readonly existing?: AdminSessionDetailDto }) {
  const { t } = useTranslation();
  const logic = useSessionFormLogic(existing);
  const { fields, set } = logic;
  return (
    <AdminShell>
      {existing ? (
        <BackLink to="/admin/$sessionId" params={{ sessionId: existing.session.id }}>
          {t("sessionForm.backToRound")}
        </BackLink>
      ) : (
        <BackLink to="/admin">{t("sessionForm.back")}</BackLink>
      )}
      <h1 className="m-0 font-serif text-[40px] leading-[1.05] font-semibold tracking-[-0.015em]">
        {existing ? t("sessionForm.titleEdit") : t("sessionForm.titleNew")}
      </h1>
      <div className="flex flex-wrap items-start gap-7">
        <form
          onSubmit={logic.onSubmit}
          noValidate
          className="flex min-w-0 flex-[999_1_520px] flex-col gap-[22px] rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-7"
        >
          {logic.formError ? <ErrorBanner title={logic.formError} /> : null}
          <FormField id="session-name" label={t("sessionForm.name")}>
            <input
              id="session-name"
              value={fields.name}
              maxLength={80}
              placeholder={t("sessionForm.namePlaceholder")}
              onChange={(e) => set("name", e.target.value)}
              className={fieldClass}
            />
          </FormField>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
            <FormField id="session-budget" label={t("sessionForm.budget")} error={logic.budgetError}>
              <div className="flex h-[52px] items-center overflow-hidden rounded-xl border-[1.5px] border-line bg-bg">
                <input
                  id="session-budget"
                  inputMode="decimal"
                  value={fields.budget}
                  onChange={(e) => set("budget", e.target.value)}
                  aria-invalid={logic.budgetError ? true : undefined}
                  className="h-full min-w-0 grow border-0 bg-transparent px-4 text-[17px] text-ink"
                />
                <span className="px-4 text-[17px] font-semibold text-muted">€</span>
              </div>
            </FormField>
            <FormField id="session-date" label={t("sessionForm.date")}>
              <input
                id="session-date"
                type="date"
                value={fields.date}
                onChange={(e) => set("date", e.target.value)}
                className={fieldClass}
              />
            </FormField>
            <FormField
              id="session-time"
              label={
                <>
                  {t("sessionForm.time")} <Optional />
                </>
              }
            >
              <input
                id="session-time"
                type="time"
                value={fields.time}
                onChange={(e) => set("time", e.target.value)}
                className={fieldClass}
              />
            </FormField>
          </div>
          <FormField
            id="session-location"
            label={
              <>
                {t("sessionForm.location")} <Optional />
              </>
            }
          >
            <input
              id="session-location"
              value={fields.location}
              maxLength={200}
              onChange={(e) => set("location", e.target.value)}
              className={fieldClass}
            />
          </FormField>
          <FormField
            id="session-note"
            label={
              <>
                {t("sessionForm.note")} <Optional />
              </>
            }
          >
            <textarea
              id="session-note"
              rows={3}
              maxLength={1000}
              value={fields.note}
              onChange={(e) => set("note", e.target.value)}
              className="resize-y rounded-xl border-[1.5px] border-line bg-bg px-4 py-3.5 text-[17px] leading-normal text-ink"
            />
          </FormField>
          <SelfSwitch
            checked={fields.self}
            disabled={logic.selfLocked}
            onChange={(next) => set("self", next)}
          />
          <div className="flex flex-wrap gap-3 pt-1">
            <Button
              type="submit"
              size="lg"
              className="rounded-[14px] px-[26px] text-[17px]"
              loading={logic.saving}
              disabled={!logic.canSubmit}
            >
              {existing ? t("sessionForm.submitEdit") : t("sessionForm.submitNew")}
            </Button>
          </div>
        </form>
        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5">
          <SectionLabel>{t("sessionForm.previewTitle")}</SectionLabel>
          <div className="overflow-hidden rounded-[22px] border border-line bg-surface shadow-card">
            <div aria-hidden="true" className="knit h-3" />
            <div className="flex flex-col gap-2.5 p-5">
              <span className="text-sm text-muted">{t("invite.kicker")}</span>
              <span className="font-serif text-[26px] leading-[1.1] font-semibold break-words">
                {fields.name || t("sessionForm.namePlaceholder")}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {logic.previewBudget !== null ? (
                  <span className="rounded-full bg-surface2 px-2.5 py-[5px] text-[13px] font-semibold">
                    {formatBudget(logic.previewBudget)}
                  </span>
                ) : null}
                {fields.date ? (
                  <span className="rounded-full bg-surface2 px-2.5 py-[5px] text-[13px] font-semibold">
                    {formatShortDateTime(fields.date, fields.time || null)}
                  </span>
                ) : null}
              </div>
            </div>
          </div>
          {existing ? null : (
            <div className="flex flex-col gap-2 rounded-[18px] bg-surface2 p-[18px]">
              <span className="text-[15px] font-bold">{t("sessionForm.codeTitle")}</span>
              <span className="text-sm leading-normal text-muted">{t("sessionForm.codeBody")}</span>
              <span className="font-serif text-[28px] font-semibold text-accent italic">
                {t("sessionForm.codeExample")}
              </span>
            </div>
          )}
        </aside>
      </div>
    </AdminShell>
  );
}
