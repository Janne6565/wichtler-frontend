import { CalendarDays, ChevronDown, Eye, Gift, MapPin, NotebookPen } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { MemberSessionViewDto } from "@/api/generated/model";
import {
  daysUntil,
  formatBudget,
  formatDayMonth,
  formatDayMonthLong,
  formatWeekdayTime,
  genitive,
} from "@/lib/format";
import { cn } from "@/lib/utils";
import { WishEditor } from "./WishEditor";

function RevealedNotice({
  organiser,
  revealedAt,
}: {
  readonly organiser: string;
  readonly revealedAt: string;
}) {
  const { t } = useTranslation();
  return (
    <div
      role="status"
      className="flex items-start gap-2.5 rounded-[14px] border border-line bg-surface2 px-3.5 py-3 text-sm leading-[1.45]"
    >
      <Eye size={18} className="mt-px shrink-0 text-muted" aria-hidden />
      <div className="flex flex-col gap-0.5">
        <b className="font-bold">{t("assignment.revealedTitle")}</b>
        <span className="text-muted">
          {t("assignment.revealedBody", { name: organiser, date: formatDayMonthLong(revealedAt) })}
        </span>
      </div>
    </div>
  );
}

function OwnWish({
  sessionId,
  wish,
}: {
  readonly sessionId: string;
  readonly wish: string | null | undefined;
}) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  return (
    <section className="overflow-hidden rounded-[18px] bg-surface2">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex min-h-[60px] w-full items-center justify-between border-0 bg-transparent px-[18px] text-left text-base font-semibold text-ink"
      >
        {t("assignment.ownWish")}
        <ChevronDown
          size={20}
          strokeWidth={2}
          aria-hidden
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open ? (
        <div className="px-[18px] pb-[18px]">
          <WishEditor sessionId={sessionId} savedWish={wish} bare />
        </div>
      ) : null}
    </section>
  );
}

/** After the reveal: who the member gives to, that person's wish list, and the practicalities. */
export function AssignmentView({ view }: { readonly view: MemberSessionViewDto }) {
  const { t } = useTranslation();
  const { session, me, assignment } = view;
  if (!assignment) return null;
  const days = daysUntil(session.giftDate);
  const relative =
    days < 0
      ? t("assignment.past")
      : days === 0
        ? t("assignment.today")
        : t("assignment.inDays", { count: days });

  return (
    <div className="mx-auto flex w-full max-w-[720px] flex-col gap-[18px]">
      {session.revealedAt ? (
        <RevealedNotice organiser={session.organiserName} revealedAt={session.revealedAt} />
      ) : null}
      {session.rolledAt ? (
        <p className="m-0 text-[15px] text-muted">
          {t("assignment.rolledOn", { name: session.name, date: formatDayMonth(session.rolledAt) })}
        </p>
      ) : null}
      <section
        aria-label={t("assignment.section")}
        className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card"
      >
        <div aria-hidden="true" className="knit h-3.5" />
        <div className="flex flex-col gap-1 px-[22px] pt-[22px] pb-6">
          <span className="text-[13px] font-bold tracking-[0.12em] text-muted uppercase">
            {t("assignment.youGift")}
          </span>
          <span className="font-serif text-[64px] leading-none font-semibold tracking-[-0.02em] break-words text-accent italic">
            {assignment.receiverName}
          </span>
        </div>
        <div className="mx-3.5 mb-3.5 flex flex-col gap-2.5 rounded-[18px] bg-bg p-[18px]">
          <span className="inline-flex items-center gap-2 text-sm font-bold">
            <NotebookPen size={18} className="text-accent" aria-hidden />
            {t("assignment.wishOf", { genitive: genitive(assignment.receiverName) })}
          </span>
          <p className="m-0 font-serif text-[19px] leading-normal whitespace-pre-line">
            {assignment.receiverWish ?? (
              <span className="font-sans text-base text-muted">{t("assignment.wishEmpty")}</span>
            )}
          </p>
          {assignment.receiverWishUpdatedAt && assignment.receiverWish ? (
            <span className="text-[13px] text-muted">
              {t("assignment.changedOn", { date: formatDayMonth(assignment.receiverWishUpdatedAt) })}
            </span>
          ) : null}
        </div>
      </section>
      <div className="grid grid-cols-2 gap-2.5">
        <div className="flex flex-col gap-1.5 rounded-[18px] border border-line bg-surface p-4">
          <Gift size={20} className="text-accent" aria-hidden />
          <span className="text-[13px] text-muted">{t("common.budget")}</span>
          <span className="font-serif text-[26px] font-semibold">{formatBudget(session.budget)}</span>
        </div>
        <div className="flex flex-col gap-1.5 rounded-[18px] border border-line bg-surface p-4">
          <CalendarDays size={20} className="text-accent" aria-hidden />
          <span className="text-[13px] text-muted">{t("common.giftDate")}</span>
          <span className="font-serif text-[26px] font-semibold">{formatDayMonth(session.giftDate)}</span>
          <span className="text-sm text-muted">
            {t("assignment.when", {
              weekdayTime: formatWeekdayTime(session.giftDate, session.giftTime),
              relative,
            })}
          </span>
        </div>
      </div>
      {session.location || session.note ? (
        <div className="flex items-start gap-3.5 px-0.5 py-1">
          <MapPin size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden />
          <span className="text-[15px] leading-normal whitespace-pre-line">
            {session.location}
            {session.location && session.note ? <br /> : null}
            {session.note ? <span className="text-muted">{session.note}</span> : null}
          </span>
        </div>
      ) : null}
      <OwnWish sessionId={session.id} wish={me.wish} />
    </div>
  );
}
