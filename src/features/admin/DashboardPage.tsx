import { Link } from "@tanstack/react-router";
import { Check, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { AdminSessionDetailDto } from "@/api/generated/model";
import { StatusChip } from "@/components/Chip";
import { PageError, PageLoading } from "@/components/QueryState";
import { problemCode } from "@/lib/apiError";
import { formatBudget, formatLongDateTime } from "@/lib/format";
import { AdminShell, BackLink } from "./AdminShell";
import { DashboardDialogs } from "./DashboardDialogs";
import { ExclusionsCard } from "./ExclusionsCard";
import { InfoCard } from "./InfoCard";
import { InviteCodeCard } from "./InviteCodeCard";
import { MembersCard } from "./MembersCard";
import { RollCard } from "./RollCard";
import {
  AssignmentsCard,
  DangerCard,
  LinkClosedCard,
  OwnEnvelopeCard,
  RolledMembersCard,
  RolledSummary,
} from "./RolledCards";
import { type DashboardLogic, useDashboardLogic } from "./useDashboardLogic";

function Title({ detail }: { readonly detail: AdminSessionDetailDto }) {
  const { t } = useTranslation();
  const { session } = detail;
  const rolled = session.status === "ROLLED";
  return (
    <>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <h1 className="m-0 font-serif text-[40px] leading-[1.05] font-semibold tracking-[-0.015em]">
          {session.name}
        </h1>
        <StatusChip
          tone={rolled ? "rolled" : "open"}
          icon={rolled ? <Check size={16} aria-hidden /> : <Clock size={16} aria-hidden />}
        >
          {rolled ? t("rolled.status") : t("dashboard.statusOpen")}
        </StatusChip>
      </div>
      <p className="-mt-2.5 mb-0 text-base text-muted">
        {formatBudget(session.budget)} · {formatLongDateTime(session.giftDate, session.giftTime)} ·{" "}
        {detail.adminParticipates ? t("dashboard.selfYes") : t("dashboard.selfNo")} ·{" "}
        <Link to="/admin/$sessionId/bearbeiten" params={{ sessionId: session.id }} className="font-semibold">
          {t("dashboard.edit")}
        </Link>
      </p>
    </>
  );
}

function OpenDashboard({
  detail,
  logic,
}: {
  readonly detail: AdminSessionDetailDto;
  readonly logic: DashboardLogic;
}) {
  const { addEx, removeEx, roll } = logic.mutations;
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-[22px]">
        <InviteCodeCard code={detail.inviteCode} sessionName={detail.session.name} />
        <MembersCard
          members={detail.members}
          onReset={(member) => logic.openDialog({ kind: "reset", member })}
          onRemove={(member) => logic.openDialog({ kind: "remove", member })}
        />
        <ExclusionsCard
          members={detail.members}
          exclusions={detail.exclusions}
          blockedName={detail.rollCheck.blockedMemberName ?? null}
          onAdd={(a, b) => addEx.mutate({ a, b })}
          adding={addEx.isPending}
          addErrorCode={addEx.isError ? (problemCode(addEx.error) ?? "UNKNOWN") : null}
          onRemove={(id) => removeEx.mutate(id)}
          removingId={removeEx.isPending ? (removeEx.variables ?? null) : null}
        />
      </div>
      <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
        <RollCard
          detail={detail}
          onRoll={() => roll.mutate()}
          rolling={roll.isPending}
          failed={roll.isError}
        />
        <InfoCard session={detail.session} />
      </aside>
    </div>
  );
}

function RolledDashboard({
  detail,
  logic,
}: {
  readonly detail: AdminSessionDetailDto;
  readonly logic: DashboardLogic;
}) {
  return (
    <>
      <RolledSummary detail={detail} />
      <div className="flex flex-wrap items-start gap-6">
        <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-[22px]">
          <AssignmentsCard
            detail={detail}
            assignments={logic.assignments}
            loading={logic.assignmentsLoading}
            onReveal={() => logic.openDialog({ kind: "reveal" })}
          />
          <LinkClosedCard code={detail.inviteCode} />
          <RolledMembersCard
            members={detail.members}
            onReset={(member) => logic.openDialog({ kind: "reset", member })}
          />
        </div>
        <aside className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
          {detail.adminParticipates ? <OwnEnvelopeCard sessionId={detail.session.id} /> : null}
          <DangerCard onReroll={() => logic.openDialog({ kind: "reroll" })} />
        </aside>
      </div>
    </>
  );
}

export function DashboardPage({ sessionId }: { readonly sessionId: string }) {
  const { t } = useTranslation();
  const logic = useDashboardLogic(sessionId);
  const { detail, query } = logic;
  return (
    <AdminShell>
      <BackLink to="/admin">{t("dashboard.back")}</BackLink>
      {query.isLoading ? <PageLoading /> : null}
      {query.isError && !detail ? <PageError onRetry={() => void query.refetch()} /> : null}
      {detail ? (
        <>
          <Title detail={detail} />
          {detail.session.status === "OPEN" ? (
            <OpenDashboard detail={detail} logic={logic} />
          ) : (
            <RolledDashboard detail={detail} logic={logic} />
          )}
          <DashboardDialogs logic={logic} memberCount={detail.members.length} />
        </>
      ) : null}
    </AdminShell>
  );
}
