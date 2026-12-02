import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { ErrorBanner } from "@/components/ErrorBanner";
import { FormField, inputClass } from "@/components/FormField";
import { PageError, PageLoading } from "@/components/QueryState";
import { AuthLayout } from "./AuthLayout";
import { InviteCard } from "./InviteCard";
import { InviteClosed, InviteUnknown } from "./InviteProblem";
import { useJoinLogic } from "./useJoinLogic";

export function JoinPage({ code }: { readonly code: string }) {
  const { t } = useTranslation();
  const logic = useJoinLogic(code);
  const { invite, fields, errors } = logic;

  if (logic.unknown) return <InviteUnknown code={code} />;
  if (logic.query.isLoading) return <PageLoading />;
  if (!invite) return <PageError onRetry={() => void logic.query.refetch()} />;
  if (invite.session.status === "ROLLED")
    return <InviteClosed code={code} sessionName={invite.session.name} />;

  return (
    <AuthLayout
      aside={<InviteCard invite={invite} showCode />}
      headerRight={
        <span className="text-sm text-muted">
          {t("common.code")} <b className="font-semibold text-ink">{invite.inviteCode}</b>
        </span>
      }
    >
      <div className="lg:hidden">
        <InviteCard invite={invite} />
      </div>
      <form onSubmit={logic.onSubmit} noValidate className="flex flex-col gap-4 pt-1.5">
        <div className="flex flex-col gap-2">
          <h2 className="m-0 font-serif text-[22px] font-semibold lg:text-4xl lg:leading-[1.08]">
            {t("invite.joinTitle")}
          </h2>
          <p className="m-0 hidden text-base leading-normal text-muted lg:block">{t("invite.noEmail")}</p>
        </div>
        {errors.form ? <ErrorBanner title={errors.form} /> : null}
        <FormField
          id="join-name"
          label={t("invite.nameLabel")}
          hint={t("invite.nameHint")}
          error={errors.name}
        >
          <input
            id="join-name"
            type="text"
            autoComplete="nickname"
            value={fields.name}
            onChange={(event) => logic.setName(event.target.value)}
            placeholder={t("invite.namePlaceholder")}
            aria-invalid={errors.name ? true : undefined}
            className={inputClass}
          />
        </FormField>
        <FormField id="join-password" label={t("invite.passwordLabel")} error={errors.password}>
          <input
            id="join-password"
            type="password"
            autoComplete="new-password"
            value={fields.password}
            onChange={(event) => logic.setPassword(event.target.value)}
            aria-invalid={errors.password ? true : undefined}
            className={inputClass}
          />
        </FormField>
        <FormField id="join-repeat" label={t("invite.passwordRepeat")} error={errors.repeat}>
          <input
            id="join-repeat"
            type="password"
            autoComplete="new-password"
            value={fields.repeat}
            onChange={(event) => logic.setRepeat(event.target.value)}
            aria-invalid={errors.repeat ? true : undefined}
            className={inputClass}
          />
        </FormField>
        <div className="flex gap-2.5 rounded-xl bg-surface2 px-3.5 py-3 text-sm leading-[1.45] text-muted lg:hidden">
          <Lock size={18} className="mt-px shrink-0 text-accent" aria-hidden />
          <span>{t("invite.noEmail")}</span>
        </div>
        <Button type="submit" size="lg" loading={logic.submitting} disabled={!logic.canSubmit}>
          {t("invite.submit")}
        </Button>
        <p className="m-0 text-center text-[15px] text-muted">
          {t("invite.alreadyMember")}{" "}
          <Link to="/j/$code/anmelden" params={{ code }} className="font-semibold">
            {t("invite.login")}
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
