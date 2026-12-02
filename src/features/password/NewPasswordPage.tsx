import { Check, Dot, KeyRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { ErrorBanner } from "@/components/ErrorBanner";
import { FormField, inputClass } from "@/components/FormField";
import { AuthLayout } from "@/features/invite/AuthLayout";
import { cn } from "@/lib/utils";
import { useNewPasswordLogic } from "./useNewPasswordLogic";

function CheckRow({ pass, label }: { readonly pass: boolean; readonly label: string }) {
  return (
    <li className={cn("flex items-center gap-2.5 text-[15px]", pass ? "text-good" : "text-muted")}>
      <span
        className={cn(
          "inline-flex size-[22px] shrink-0 items-center justify-center rounded-full",
          pass ? "bg-good-soft" : "bg-surface2",
        )}
      >
        {pass ? (
          <Check size={14} strokeWidth={2.4} aria-hidden />
        ) : (
          <Dot size={14} strokeWidth={3} aria-hidden />
        )}
      </span>
      {label}
    </li>
  );
}

/** After a reset: the one-time password got the member in, now they pick their own. */
export function NewPasswordPage() {
  const { t } = useTranslation();
  const logic = useNewPasswordLogic();
  return (
    <AuthLayout>
      <div className="flex flex-col gap-[22px] pt-5">
        <div className="flex size-16 items-center justify-center rounded-[20px] bg-accent-soft text-accent">
          <KeyRound size={30} aria-hidden />
        </div>
        <div className="flex flex-col gap-2.5">
          <h1 className="m-0 font-serif text-[32px] leading-[1.08] font-semibold tracking-[-0.015em]">
            {t("password.title")}
          </h1>
          <p className="m-0 text-base leading-normal text-muted">{t("password.body")}</p>
        </div>
        {logic.unchanged ? <ErrorBanner title={t("password.unchanged")} /> : null}
        {logic.failed ? <ErrorBanner title={t("errors.generic")} /> : null}
        <form onSubmit={logic.onSubmit} className="flex flex-col gap-4">
          <FormField id="new-password" label={t("password.newLabel")}>
            <input
              id="new-password"
              type="password"
              autoComplete="new-password"
              value={logic.password}
              onChange={(event) => logic.setPassword(event.target.value)}
              className={inputClass}
            />
          </FormField>
          <FormField id="new-password-repeat" label={t("password.repeatLabel")}>
            <input
              id="new-password-repeat"
              type="password"
              autoComplete="new-password"
              value={logic.repeat}
              onChange={(event) => logic.setRepeat(event.target.value)}
              className={inputClass}
            />
          </FormField>
          <ul aria-live="polite" className="m-0 flex list-none flex-col gap-2 p-0">
            <CheckRow pass={logic.checks.longEnough} label={t("password.checkLength")} />
            <CheckRow pass={logic.checks.matches} label={t("password.checkMatch")} />
          </ul>
          <Button
            type="submit"
            size="lg"
            className="mt-1.5"
            loading={logic.submitting}
            disabled={!logic.canSubmit}
          >
            {t("password.submit")}
          </Button>
        </form>
      </div>
    </AuthLayout>
  );
}
