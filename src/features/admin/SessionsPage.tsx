import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import type { TFunction } from "i18next";
import { Check, Clock, Plus, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { listSessions } from "@/api/generated/admin/admin";
import type { AdminSessionSummaryDto } from "@/api/generated/model";
import { buttonBase, buttonVariants } from "@/components/Button";
import { StatusChip } from "@/components/Chip";
import { PageError, PageLoading } from "@/components/QueryState";
import { formatBudget, formatDayMonth } from "@/lib/format";
import { queryKeys } from "@/lib/queryKeys";
import { cn } from "@/lib/utils";
import { MIN_MEMBERS_TO_ROLL } from "@/lib/validators";
import { AdminShell } from "./AdminShell";

function footLine(t: TFunction, session: AdminSessionSummaryDto): string {
  if (session.status === "ROLLED" && session.rolledAt)
    return t("sessions.footRolled", { date: formatDayMonth(session.rolledAt) });
  if (session.memberCount === 0) return t("sessions.footNone");
  if (session.memberCount < MIN_MEMBERS_TO_ROLL) {
    return t("sessions.footMissing", { count: MIN_MEMBERS_TO_ROLL - session.memberCount });
  }
  return session.lastJoinedName ? t("sessions.footNew", { name: session.lastJoinedName }) : "";
}

function SessionCard({ session }: { readonly session: AdminSessionSummaryDto }) {
  const { t } = useTranslation();
  const rolled = session.status === "ROLLED";
  return (
    <Link
      to="/admin/$sessionId"
      params={{ sessionId: session.id }}
      className="group text-inherit no-underline hover:text-inherit"
    >
      <article className="flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface shadow-card transition-transform duration-150 group-hover:-translate-y-0.5">
        <div aria-hidden="true" className={cn("knit h-3", rolled && "opacity-50")} />
        <div className="flex grow flex-col gap-3.5 px-[22px] pt-5 pb-[22px]">
          <div className="flex items-start justify-between gap-3">
            <h2 className="m-0 font-serif text-[23px] leading-[1.15] font-semibold">{session.name}</h2>
            <StatusChip
              tone={rolled ? "rolled" : "open"}
              className="h-7 px-[11px] text-[13px]"
              icon={rolled ? <Check size={14} aria-hidden /> : <Clock size={14} aria-hidden />}
            >
              {rolled ? t("sessions.statusRolled") : t("sessions.statusOpen")}
            </StatusChip>
          </div>
          <dl className="m-0 grid grid-cols-3 gap-2.5">
            {[
              [t("sessions.members"), String(session.memberCount)],
              [t("sessions.budget"), formatBudget(session.budget)],
              [t("sessions.date"), formatDayMonth(session.giftDate)],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col gap-0.5">
                <dt className="text-[13px] text-muted">{label}</dt>
                <dd className="m-0 text-[17px] font-bold">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="grow" />
          <div className="flex items-center justify-between gap-3 border-t border-dashed border-line pt-3 text-sm text-muted">
            <span>{footLine(t, session)}</span>
            <span className="font-serif text-[15px] text-ink italic">{session.inviteCode}</span>
          </div>
        </div>
      </article>
    </Link>
  );
}

function EmptyState() {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center gap-[18px] rounded-[28px] border-2 border-dashed border-line px-6 py-16 text-center">
      <div className="knit flex size-[120px] items-center justify-center rounded-full">
        <div className="flex size-[82px] items-center justify-center rounded-full bg-surface text-accent shadow-card">
          <Sparkles size={36} aria-hidden />
        </div>
      </div>
      <h2 className="m-0 font-serif text-[30px] font-semibold">{t("sessions.emptyTitle")}</h2>
      <p className="m-0 max-w-[440px] text-base leading-[1.55] text-muted">{t("sessions.emptyBody")}</p>
      <Link
        to="/admin/neu"
        className={cn(
          buttonBase,
          buttonVariants.primary,
          "h-[52px] rounded-[14px] px-6 hover:text-on-accent",
        )}
      >
        <Plus size={20} aria-hidden />
        {t("sessions.emptyCta")}
      </Link>
    </div>
  );
}

export function SessionsPage() {
  const { t } = useTranslation();
  const query = useQuery({ queryKey: queryKeys.adminSessionList(), queryFn: () => listSessions() });
  const sessions = query.data ?? [];
  const open = sessions.filter((s) => s.status === "OPEN").length;
  return (
    <AdminShell>
      <div className="flex flex-wrap items-end justify-between gap-4 pt-4">
        <div className="flex flex-col gap-1.5">
          <h1 className="m-0 font-serif text-[40px] leading-[1.05] font-semibold tracking-[-0.015em]">
            {t("sessions.title")}
          </h1>
          {query.data ? (
            <p className="m-0 text-base text-muted">
              {sessions.length
                ? t("sessions.summary", { open, rolled: sessions.length - open })
                : t("sessions.emptySummary")}
            </p>
          ) : null}
        </div>
        {sessions.length ? (
          <Link
            to="/admin/neu"
            className={cn(
              buttonBase,
              buttonVariants.primary,
              "h-[50px] rounded-[14px] px-[22px] hover:text-on-accent",
            )}
          >
            <Plus size={20} aria-hidden />
            {t("sessions.new")}
          </Link>
        ) : null}
      </div>
      {query.isLoading ? <PageLoading /> : null}
      {query.isError ? <PageError onRetry={() => void query.refetch()} /> : null}
      {query.data && sessions.length === 0 ? <EmptyState /> : null}
      {sessions.length ? (
        <div className="grid grid-cols-[repeat(auto-fill,minmax(300px,1fr))] gap-5">
          {sessions.map((session) => (
            <SessionCard key={session.id} session={session} />
          ))}
        </div>
      ) : null}
    </AdminShell>
  );
}
