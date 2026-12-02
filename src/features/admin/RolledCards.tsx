import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Eye, EyeOff, KeyRound, Lock, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { AdminMemberDto, AdminSessionDetailDto, RevealedAssignmentDto } from "@/api/generated/model";
import { Avatar } from "@/components/Avatar";
import { Button, buttonBase, buttonVariants } from "@/components/Button";
import { formatInstantLong } from "@/lib/format";
import { cn } from "@/lib/utils";

export function RolledSummary({ detail }: { readonly detail: AdminSessionDetailDto }) {
  const { t } = useTranslation();
  const total = detail.members.length;
  const opened = detail.openedCount;
  return (
    <div className="flex flex-wrap items-center gap-[18px] rounded-[22px] border border-line bg-surface px-6 py-5 shadow-card">
      <span className="inline-flex size-[52px] shrink-0 items-center justify-center rounded-2xl bg-good-soft text-good">
        <Check size={26} aria-hidden />
      </span>
      <div className="flex flex-[1_1_300px] flex-col gap-1">
        {detail.session.rolledAt ? (
          <span className="font-serif text-[22px] font-semibold">
            {t("rolled.rolledAt", { date: formatInstantLong(detail.session.rolledAt) })}
          </span>
        ) : null}
        <span className="text-[15px] text-muted">{t("rolled.openedSummary", { total, opened })}</span>
      </div>
      <div
        role="img"
        aria-label={t("rolled.openedAria", { opened, total })}
        className="flex flex-wrap gap-1.5"
      >
        {detail.members.map((member) => (
          <span
            key={member.id}
            className={cn("h-7 w-3.5 rounded", member.envelopeOpened ? "bg-good" : "bg-line")}
          />
        ))}
      </div>
    </div>
  );
}

function HiddenEnvelopes() {
  return (
    <div aria-hidden="true" className="relative h-[120px] w-[170px] shrink-0">
      <div className="absolute top-[18px] left-0 h-[92px] w-[140px] -rotate-[8deg] rounded-[10px] bg-env2" />
      <div className="absolute top-2.5 left-[22px] h-[92px] w-[140px] rotate-[4deg] rounded-[10px] bg-env shadow-card" />
      <div
        className="absolute top-2.5 left-[22px] h-14 w-[140px] rotate-[4deg] bg-env2"
        style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", transformOrigin: "50% 160%" }}
      />
      <div className="absolute top-[50px] left-[78px] size-[30px] rounded-full bg-accent" />
    </div>
  );
}

interface AssignmentsCardProps {
  readonly detail: AdminSessionDetailDto;
  readonly assignments: RevealedAssignmentDto[] | undefined;
  readonly loading: boolean;
  readonly onReveal: () => void;
}

export function AssignmentsCard({ detail, assignments, loading, onReveal }: AssignmentsCardProps) {
  const { t } = useTranslation();
  const revealedAt = detail.session.revealedAt;
  return (
    <section
      aria-labelledby="assignments-title"
      className="overflow-hidden rounded-[26px] border border-line bg-surface"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 px-[26px] pt-[22px] pb-2.5">
        <h2 id="assignments-title" className="m-0 font-serif text-[26px] font-semibold">
          {t("rolled.assignmentsTitle")}
        </h2>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
          {revealedAt ? <Eye size={16} aria-hidden /> : <EyeOff size={16} aria-hidden />}
          {revealedAt ? t("rolled.revealed") : t("rolled.hidden")}
        </span>
      </div>
      {revealedAt ? (
        <>
          <div className="mx-[26px] mt-1.5 mb-3.5 flex gap-2.5 rounded-[14px] bg-surface2 px-3.5 py-3 text-sm leading-normal">
            <Eye size={18} className="mt-px shrink-0 text-muted" aria-hidden />
            <span>{t("rolled.revealedNote", { date: formatInstantLong(revealedAt) })}</span>
          </div>
          {loading ? <p className="px-[26px] pb-5 text-muted">{t("common.loading")}</p> : null}
          <ol className="m-0 list-none px-3.5 pb-[18px]">
            {(assignments ?? []).map((a, index) => (
              <li
                key={a.giverId}
                className={cn(
                  "grid grid-cols-[minmax(0,1fr)_40px_minmax(0,1fr)] items-center gap-2 px-3 py-2.5",
                  index > 0 && "border-t border-line",
                )}
              >
                <span className="flex min-w-0 items-center gap-2.5 text-base font-bold">
                  <Avatar id={a.giverId} name={a.giverName} size={34} />
                  <span className="truncate">{a.giverName}</span>
                </span>
                <ArrowRight
                  size={20}
                  className="justify-self-center text-muted"
                  aria-label={t("rolled.gives")}
                />
                <span className="flex min-w-0 items-center gap-2.5 text-base font-bold">
                  <Avatar id={a.receiverId} name={a.receiverName} size={34} />
                  <span className="truncate">{a.receiverName}</span>
                </span>
              </li>
            ))}
          </ol>
        </>
      ) : (
        <div className="flex flex-wrap items-center gap-7 px-[26px] pt-2.5 pb-7">
          <HiddenEnvelopes />
          <div className="flex flex-[1_1_260px] flex-col gap-3">
            <p className="m-0 text-[17px] leading-normal">
              <b>{t("rolled.hiddenLead")}</b> {t("rolled.hiddenBody")}
            </p>
            <p className="m-0 text-[15px] leading-normal text-muted">{t("rolled.hiddenHint")}</p>
            <Button
              variant="inkOutline"
              onClick={onReveal}
              icon={<Eye size={18} aria-hidden />}
              className="h-[50px] self-start rounded-[14px]"
            >
              {t("rolled.reveal")}
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}

export function LinkClosedCard({ code }: { readonly code: string }) {
  const { t } = useTranslation();
  return (
    <section
      aria-labelledby="link-closed-title"
      className="flex flex-wrap items-center gap-[18px] rounded-[22px] bg-surface2 px-6 py-[22px]"
    >
      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-[14px] bg-surface text-muted">
        <Lock size={22} aria-hidden />
      </span>
      <div className="flex flex-[1_1_260px] flex-col gap-1">
        <h2 id="link-closed-title" className="m-0 text-[17px] font-bold">
          {t("rolled.linkClosedTitle")}
        </h2>
        <span className="text-[15px] leading-normal text-muted">
          {t("rolled.linkClosedBefore")}{" "}
          <span className="font-serif text-ink italic line-through">{code}</span>{" "}
          {t("rolled.linkClosedAfter")}
        </span>
      </div>
    </section>
  );
}

export function RolledMembersCard({
  members,
  onReset,
}: {
  readonly members: AdminMemberDto[];
  readonly onReset: (member: AdminMemberDto) => void;
}) {
  const { t } = useTranslation();
  return (
    <section
      aria-labelledby="rolled-members-title"
      className="rounded-[22px] border border-line bg-surface px-6 pt-5 pb-3.5"
    >
      <h2 id="rolled-members-title" className="m-0 mb-2 font-serif text-2xl font-semibold">
        {t("dashboard.membersTitle")}
      </h2>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-x-4 gap-y-1 p-0">
        {members.map((member) => (
          <li key={member.id} className="flex min-h-[52px] items-center gap-2.5">
            <Avatar id={member.id} name={member.displayName} size={34} />
            <span className="grow truncate text-base font-semibold">{member.displayName}</span>
            {member.organiser ? null : (
              <button
                type="button"
                onClick={() => onReset(member)}
                aria-label={t("rolled.resetFor", { name: member.displayName })}
                className="inline-flex size-11 items-center justify-center rounded-xl border-0 bg-transparent text-muted hover:bg-surface2"
              >
                <KeyRound size={18} aria-hidden />
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function OwnEnvelopeCard({ sessionId }: { readonly sessionId: string }) {
  const { t } = useTranslation();
  return (
    <section className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
      <div aria-hidden="true" className="knit h-3" />
      <div className="flex flex-col gap-2.5 px-[22px] pt-5 pb-[22px]">
        <h2 className="m-0 font-serif text-[22px] font-semibold">{t("rolled.ownTitle")}</h2>
        <p className="m-0 text-[15px] leading-normal text-muted">{t("rolled.ownBody")}</p>
        <Link
          to="/runde/$sessionId"
          params={{ sessionId }}
          className={cn(buttonBase, buttonVariants.primary, "h-[52px] rounded-[14px] hover:text-on-accent")}
        >
          {t("rolled.ownCta")}
        </Link>
      </div>
    </section>
  );
}

export function DangerCard({ onReroll }: { readonly onReroll: () => void }) {
  const { t } = useTranslation();
  return (
    <section
      aria-labelledby="danger-title"
      className="flex flex-col gap-2.5 rounded-3xl border-[1.5px] border-danger px-[22px] pt-5 pb-[22px]"
    >
      <h2 id="danger-title" className="m-0 text-[13px] font-bold tracking-[0.08em] text-danger uppercase">
        {t("rolled.dangerTitle")}
      </h2>
      <p className="m-0 text-[15px] leading-normal">{t("rolled.dangerBody")}</p>
      <Button
        variant="dangerOutline"
        onClick={onReroll}
        icon={<RotateCcw size={18} aria-hidden />}
        className="h-[50px] rounded-[14px]"
      >
        {t("rolled.reroll")}
      </Button>
    </section>
  );
}
