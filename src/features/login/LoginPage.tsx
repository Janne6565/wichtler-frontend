import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { ErrorBanner } from "@/components/ErrorBanner";
import { FormField, inputClass } from "@/components/FormField";
import { PageError, PageLoading } from "@/components/QueryState";
import { AuthLayout } from "@/features/invite/AuthLayout";
import { InviteCard } from "@/features/invite/InviteCard";
import { InviteUnknown } from "@/features/invite/InviteProblem";
import { formatBudget, formatDayMonth } from "@/lib/format";
import { useLoginLogic } from "./useLoginLogic";

export function LoginPage({ code }: { readonly code: string }) {
  const { t } = useTranslation();
  const logic = useLoginLogic(code);
  const { invite } = logic;

  if (logic.unknown) return <InviteUnknown code={code} />;
  if (logic.query.isLoading) return <PageLoading />;
  if (!invite) return <PageError onRetry={() => void logic.query.refetch()} />;
  const session = invite.session;
  const open = session.status === "OPEN";

  return (
    <AuthLayout
      aside={<InviteCard invite={invite} showCode />}
      footer={
        <p className="m-0 max-w-[300px] text-center text-sm leading-normal text-muted">{t("login.scope")}</p>
      }
    >
      <div className="flex flex-col gap-2 pt-6 lg:pt-0">
        <p className="m-0 text-[15px] text-muted lg:hidden">
          {session.name} · {formatBudget(session.budget)} · {formatDayMonth(session.giftDate)}
        </p>
        <h1 className="m-0 font-serif text-4xl leading-[1.05] font-semibold tracking-[-0.015em]">
          {t("login.title")}
        </h1>
      </div>
      {logic.wrongCredentials ? (
        <ErrorBanner title={t("login.errorTitle")}>
          {t("login.errorBody", { name: session.organiserName })}
        </ErrorBanner>
      ) : null}
      {logic.otherErrorCode ? (
        <ErrorBanner
          title={logic.otherErrorCode === "RATE_LIMITED" ? t("errors.RATE_LIMITED") : t("errors.generic")}
        />
      ) : null}
      <form onSubmit={logic.onSubmit} className="flex flex-col gap-4">
        <FormField id="login-name" label={t("login.nameLabel")}>
          <input
            id="login-name"
            type="text"
            autoComplete="username"
            value={logic.name}
            onChange={(event) => logic.setName(event.target.value)}
            aria-invalid={logic.wrongCredentials || undefined}
            className={inputClass}
          />
        </FormField>
        <FormField id="login-password" label={t("login.passwordLabel")}>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={logic.password}
            onChange={(event) => logic.setPassword(event.target.value)}
            aria-invalid={logic.wrongCredentials || undefined}
            className={inputClass}
          />
        </FormField>
        <Button
          type="submit"
          size="lg"
          className="mt-1.5"
          loading={logic.submitting}
          disabled={!logic.canSubmit}
        >
          {t("login.submit")}
        </Button>
      </form>
      {open ? (
        <p className="m-0 text-center text-[15px] text-muted">
          {t("login.notYet")}{" "}
          <Link to="/j/$code" params={{ code }} className="font-semibold">
            {t("login.joinLink")}
          </Link>
        </p>
      ) : null}
    </AuthLayout>
  );
}
