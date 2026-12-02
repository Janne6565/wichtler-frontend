import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Check, KeyRound, Minus, MoreHorizontal, UserMinus, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { AdminMemberDto } from "@/api/generated/model";
import { Avatar } from "@/components/Avatar";
import { formatInstantShort } from "@/lib/format";
import { cn } from "@/lib/utils";

interface MembersCardProps {
  readonly members: AdminMemberDto[];
  readonly onReset: (member: AdminMemberDto) => void;
  readonly onRemove: (member: AdminMemberDto) => void;
}

const itemClass =
  "flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-[10px] px-3 text-[15px] font-semibold outline-none";

function MemberMenu({
  member,
  onReset,
  onRemove,
}: { readonly member: AdminMemberDto } & Omit<MembersCardProps, "members">) {
  const { t } = useTranslation();
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        aria-label={t("dashboard.optionsFor", { name: member.displayName })}
        className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl text-ink data-[state=open]:bg-surface2"
      >
        <MoreHorizontal size={22} aria-hidden />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={6}
          className="z-30 w-[250px] rounded-2xl border border-line bg-surface p-1.5 text-ink shadow-pop"
        >
          <DropdownMenu.Item
            onSelect={() => onReset(member)}
            className={cn(itemClass, "data-highlighted:bg-surface2")}
          >
            <KeyRound size={18} aria-hidden />
            {t("dashboard.resetPassword")}
          </DropdownMenu.Item>
          <DropdownMenu.Item
            onSelect={() => onRemove(member)}
            className={cn(itemClass, "text-danger data-highlighted:bg-danger-soft")}
          >
            <UserMinus size={18} aria-hidden />
            {t("dashboard.remove")}
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}

/** Before the roll: everyone with join time and wish status, each with a menu. */
export function MembersCard({ members, onReset, onRemove }: MembersCardProps) {
  const { t } = useTranslation();
  return (
    <section aria-labelledby="members-title" className="rounded-[22px] border border-line bg-surface">
      <div className="flex items-baseline justify-between px-6 pt-5 pb-2">
        <h2 id="members-title" className="m-0 font-serif text-2xl font-semibold">
          {t("dashboard.membersTitle")}
        </h2>
        <span className="text-[15px] text-muted">{t("common.people", { count: members.length })}</span>
      </div>
      {members.length === 0 ? (
        <div className="mx-6 mt-2 mb-6 flex flex-col items-center gap-2.5 rounded-[18px] border-2 border-dashed border-line px-5 py-9 text-center">
          <Users size={28} className="text-muted" aria-hidden />
          <span className="font-serif text-[22px] font-semibold">{t("dashboard.noMembersTitle")}</span>
          <span className="max-w-[380px] text-[15px] leading-normal text-muted">
            {t("dashboard.noMembersBody")}
          </span>
        </div>
      ) : (
        <ul className="m-0 list-none px-3 pb-3">
          {members.map((member, index) => (
            <li
              key={member.id}
              className={cn(
                "flex items-center gap-3.5 rounded-xl px-3 py-2.5",
                index > 0 && "border-t border-line",
              )}
            >
              <Avatar id={member.id} name={member.displayName} size={40} />
              <div className="flex min-w-0 grow flex-col gap-0.5">
                <span className="flex items-center gap-2 text-base font-bold">
                  <span className="truncate">{member.displayName}</span>
                  {member.organiser ? (
                    <span className="shrink-0 rounded-md bg-surface2 px-2 py-0.5 text-xs font-bold text-muted">
                      {t("dashboard.youAdmin")}
                    </span>
                  ) : null}
                </span>
                <span className="text-sm text-muted">
                  {member.organiser
                    ? t("dashboard.createdRound")
                    : t("dashboard.joinedAt", { date: formatInstantShort(member.joinedAt) })}
                </span>
              </div>
              <span
                className={cn(
                  "hidden items-center gap-1.5 text-sm whitespace-nowrap sm:inline-flex",
                  member.hasWish ? "text-good" : "text-muted",
                )}
              >
                {member.hasWish ? <Check size={16} aria-hidden /> : <Minus size={16} aria-hidden />}
                {member.hasWish ? t("dashboard.wishFilled") : t("dashboard.wishEmpty")}
              </span>
              {member.organiser ? (
                <span className="size-11 shrink-0" />
              ) : (
                <MemberMenu member={member} onReset={onReset} onRemove={onRemove} />
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
