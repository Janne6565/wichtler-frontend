import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { AccountMenu } from "@/components/AccountMenu";
import { KnitBand } from "@/components/Knit";
import { FlameMark } from "@/components/Logo";
import { useAppSelector } from "@/store/hooks";

export function AdminShell({ children }: { readonly children: ReactNode }) {
  const { t } = useTranslation();
  const claims = useAppSelector((state) => state.auth.claims);
  return (
    <div className="flex min-h-screen flex-col">
      <KnitBand className="h-[18px]" />
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link to="/admin" className="flex items-center gap-2 text-ink no-underline hover:text-ink">
            <FlameMark size={22} className="text-accent" />
            <span className="font-serif text-2xl font-semibold italic">{t("common.appName")}</span>
            <span className="ml-1.5 rounded-md bg-surface2 px-2 py-[3px] text-xs font-bold tracking-[0.06em] text-muted uppercase">
              {t("common.adminBadge")}
            </span>
          </Link>
          {claims ? <AccountMenu id={claims.sub} name={claims.name} /> : null}
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-[1160px] flex-col gap-[22px] px-4 pt-6 pb-14 sm:px-6">
        {children}
      </main>
    </div>
  );
}

export function BackLink({
  children,
  to,
  params,
}: {
  readonly children: ReactNode;
  readonly to: "/admin" | "/admin/$sessionId";
  readonly params?: { sessionId: string };
}) {
  return (
    <Link
      to={to}
      params={params as never}
      className="inline-flex min-h-11 items-center gap-1.5 self-start text-[15px] font-semibold no-underline"
    >
      <ArrowLeft size={18} aria-hidden />
      {children}
    </Link>
  );
}
