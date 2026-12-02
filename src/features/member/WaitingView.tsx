import { CalendarDays, Gift, MapPin, NotebookPen } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import type { MemberSessionViewDto } from "@/api/generated/model";
import { Avatar } from "@/components/Avatar";
import { SectionLabel } from "@/components/Chip";
import { daysUntil, formatBudget, formatLongDateTime } from "@/lib/format";
import { WishEditor } from "./WishEditor";

function Candle() {
  return (
    <div aria-hidden="true" className="flex h-[72px] w-14 shrink-0 flex-col items-center justify-end">
      <svg width="22" height="30" viewBox="0 0 22 30" aria-hidden="true" className="animate-flick block">
        <path
          d="M11 1C13 8 19 11 19 19a8 8 0 0 1-16 0c0-4 2.5-6.5 4-8 .4 2.6 1.8 3.8 3 3.8C9.5 10 10 5.5 11 1z"
          fill="#E9A23B"
        />
        <path
          d="M11 12c1 3 3.5 4.5 3.5 8a3.5 3.5 0 0 1-7 0c0-2 1-3 2-4 .2 1 .8 1.6 1.3 1.6-.3-2.1 0-4 .2-5.6z"
          fill="#FCE3A6"
        />
      </svg>
      <div className="h-1.5 w-0.5 bg-ink opacity-60" />
      <div className="knit h-[34px] w-[30px] rounded-t-md rounded-b" />
    </div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  readonly icon: ReactNode;
  readonly label: string;
  readonly value: string;
}) {
  return (
    <div className="flex items-start gap-3.5 border-b border-line py-3">
      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-surface2 text-accent">
        {icon}
      </span>
      <div className="flex flex-col gap-0.5">
        <span className="text-[13px] text-muted">{label}</span>
        <span className="text-base leading-[1.4] font-semibold whitespace-pre-line">{value}</span>
      </div>
    </div>
  );
}

/** Before the roll: status, wish list editor, round info, who is in. */
export function WaitingView({ view }: { readonly view: MemberSessionViewDto }) {
  const { t } = useTranslation();
  const { session, me, members } = view;
  const days = daysUntil(session.giftDate);
  return (
    <>
      <div className="flex flex-col gap-1">
        <p className="m-0 text-[15px] text-muted lg:text-base">{t("member.yourRound")}</p>
        <h1 className="m-0 font-serif text-[30px] leading-[1.1] font-semibold tracking-[-0.015em] lg:text-[44px]">
          {session.name}
        </h1>
      </div>
      <div className="flex flex-wrap items-center gap-4 rounded-[22px] border border-line bg-surface p-5 shadow-card lg:gap-x-7 lg:px-7">
        <Candle />
        <div className="flex flex-[1_1_220px] flex-col gap-1.5">
          <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-accent-soft px-2.5 py-1 text-[13px] font-bold">
            <span className="size-[7px] rounded-full bg-accent" />
            {t("member.notRolled")}
          </span>
          <p className="m-0 text-[15px] leading-normal text-muted lg:text-[17px]">
            {t("member.waitingBody", { name: session.organiserName })}
          </p>
        </div>
        {days >= 0 ? (
          <div className="hidden flex-col items-end gap-0.5 border-l border-dashed border-line pl-6 lg:flex">
            <span className="text-sm text-muted">
              {days === 0 ? t("member.giftToday") : t("member.giftIn")}
            </span>
            {days > 0 ? (
              <span className="font-serif text-4xl leading-none font-semibold">
                {t("member.days", { count: days })}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="flex flex-wrap items-start gap-6">
        <div className="min-w-0 flex-[999_1_560px]">
          <WishEditor sessionId={session.id} savedWish={me.wish} />
        </div>
        <aside className="flex min-w-0 flex-[1_1_300px] flex-col gap-6">
          <section aria-labelledby="info-title" className="flex flex-col gap-1">
            <SectionLabel id="info-title" className="mb-1.5">
              {t("member.infoTitle")}
            </SectionLabel>
            <InfoRow
              icon={<Gift size={18} aria-hidden />}
              label={t("common.budget")}
              value={t("member.budgetUpTo", { budget: formatBudget(session.budget) })}
            />
            <InfoRow
              icon={<CalendarDays size={18} aria-hidden />}
              label={t("common.giftDate")}
              value={formatLongDateTime(session.giftDate, session.giftTime)}
            />
            {session.location ? (
              <InfoRow
                icon={<MapPin size={18} aria-hidden />}
                label={t("common.location")}
                value={session.location}
              />
            ) : null}
            {session.note ? (
              <InfoRow
                icon={<NotebookPen size={18} aria-hidden />}
                label={t("common.noteFrom", { name: session.organiserName })}
                value={session.note}
              />
            ) : null}
          </section>
          <section aria-labelledby="who-title" className="flex flex-col gap-3 pb-2">
            <div className="flex items-baseline justify-between">
              <SectionLabel id="who-title">{t("member.alreadyIn")}</SectionLabel>
              <span className="text-sm text-muted">{t("common.people", { count: members.length })}</span>
            </div>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {members.map((member) => (
                <li
                  key={member.id}
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface pr-3.5 pl-[5px] text-[15px] font-semibold"
                >
                  <Avatar id={member.id} name={member.displayName} />
                  {member.me ? t("member.youSuffix", { name: member.displayName }) : member.displayName}
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}
