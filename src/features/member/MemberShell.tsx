import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { AccountMenu } from "@/components/AccountMenu";
import { KnitBand } from "@/components/Knit";
import { Logo } from "@/components/Logo";
import { useAppSelector } from "@/store/hooks";

/** Header, optional organiser banner and the knit bands around every member screen. */
export function MemberShell({
  sessionId,
  children,
}: {
  readonly sessionId: string;
  readonly children: ReactNode;
}) {
  const { t } = useTranslation();
  const claims = useAppSelector((state) => state.auth.claims);
  const isAdmin = claims?.kind === "ADMIN";
  return (
    <div className="flex min-h-screen flex-col">
      <KnitBand className="lg:h-[18px]" />
      {isAdmin ? (
        <div className="flex items-center justify-between gap-3 bg-ink py-1 pr-4 pl-[22px] text-sm text-bg">
          <span className="inline-flex items-center gap-2">
            <ShieldCheck size={16} aria-hidden />
            {t("member.adminBanner")}
          </span>
          <Link
            to="/admin/$sessionId"
            params={{ sessionId }}
            className="inline-flex min-h-11 items-center font-bold text-bg hover:text-bg"
          >
            {t("member.adminBannerLink")}
          </Link>
        </div>
      ) : null}
      <header className="lg:border-b lg:border-line lg:bg-surface">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 pt-3.5 pr-4 pl-[22px] lg:px-6 lg:py-3">
          <Logo />
          {claims ? <AccountMenu id={claims.sub} name={claims.name} /> : null}
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-[1160px] grow flex-col gap-[18px] px-[22px] pt-[18px] lg:gap-6 lg:px-6 lg:pt-9 lg:pb-14">
        {children}
      </main>
      <KnitBand className="mt-6 h-3.5 opacity-70" />
    </div>
  );
}
