import { CalendarDays, Gift, MapPin } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { InvitePreviewDto } from "@/api/generated/model";
import { Avatar } from "@/components/Avatar";
import { InfoChip } from "@/components/Chip";
import { formatBudget, formatShortDateTime } from "@/lib/format";

/** "Du bist eingeladen zum ...": name, budget, date, place, note, and who is already in. */
export function InviteCard({
  invite,
  showCode = false,
}: {
  readonly invite: InvitePreviewDto;
  readonly showCode?: boolean;
}) {
  const { t } = useTranslation();
  const { session, memberNames } = invite;
  const count = memberNames.length;
  return (
    <div className="overflow-hidden rounded-[22px] border border-line bg-surface shadow-card">
      <div className="flex flex-col gap-3.5 px-[22px] pt-[22px] pb-5 lg:px-8 lg:pt-8">
        <p className="m-0 text-[15px] text-muted">{t("invite.kicker")}</p>
        <h1 className="m-0 font-serif text-[32px] leading-[1.08] font-semibold tracking-[-0.015em] lg:text-[46px] lg:leading-[1.04]">
          {session.name}
        </h1>
        <div className="flex flex-wrap gap-2">
          <InfoChip icon={<Gift size={16} aria-hidden />}>{formatBudget(session.budget)}</InfoChip>
          <InfoChip icon={<CalendarDays size={16} aria-hidden />}>
            {formatShortDateTime(session.giftDate, session.giftTime)}
          </InfoChip>
          {session.location ? (
            <InfoChip icon={<MapPin size={16} aria-hidden />}>{session.location}</InfoChip>
          ) : null}
        </div>
        {session.note ? (
          <p className="m-0 text-[15px] leading-normal whitespace-pre-line text-muted">{session.note}</p>
        ) : null}
      </div>
      <div className="flex items-center gap-2.5 border-t border-dashed border-line bg-surface2 px-[22px] py-3.5 lg:px-8">
        {count > 0 ? (
          <div className="flex">
            {memberNames.slice(0, 6).map((name) => (
              <Avatar key={name} id={name} name={name} className="-mr-2 border-2 border-surface2" />
            ))}
          </div>
        ) : null}
        <span className="pl-2 text-sm text-muted">
          {count > 0 ? (
            <>
              <b className="text-ink">{t("invite.alreadyIn", { count })}</b>
              {showCode ? null : t("invite.youWouldBe", { number: count + 1 })}
            </>
          ) : (
            t("invite.nobodyYet")
          )}
        </span>
        {showCode ? (
          <>
            <span className="grow" />
            <span className="font-serif text-[17px] italic">{invite.inviteCode}</span>
          </>
        ) : null}
      </div>
    </div>
  );
}
