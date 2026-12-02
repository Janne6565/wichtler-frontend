import { Info, Lock, Shuffle } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { AdminSessionDetailDto } from "@/api/generated/model";
import { Button } from "@/components/Button";

interface RollCardProps {
  readonly detail: AdminSessionDetailDto;
  readonly onRoll: () => void;
  readonly rolling: boolean;
  readonly failed: boolean;
}

function useBlockReason(detail: AdminSessionDetailDto): { title: string; body: string } | null {
  const { t } = useTranslation();
  const check = detail.rollCheck;
  if (check.possible) return null;
  if (check.blocker === "TOO_FEW")
    return {
      title: t("dashboard.tooFewTitle"),
      body: t("dashboard.tooFewBody", { count: detail.members.length }),
    };
  if (check.blocker === "MEMBER_BLOCKED" && check.blockedMemberName) {
    return {
      title: t("dashboard.blockedTitle"),
      body: t("dashboard.blockedMember", { name: check.blockedMemberName }),
    };
  }
  return { title: t("dashboard.blockedTitle"), body: t("dashboard.noDistribution") };
}

/** The big button, or the reason it is disabled, spelled out next to it. */
export function RollCard({ detail, onRoll, rolling, failed }: RollCardProps) {
  const { t } = useTranslation();
  const reason = useBlockReason(detail);
  return (
    <section
      aria-labelledby="roll-title"
      className="flex flex-col gap-4 rounded-[26px] border border-line bg-surface p-6 shadow-card"
    >
      <h2 id="roll-title" className="m-0 font-serif text-[26px] font-semibold">
        {t("dashboard.rollTitle")}
      </h2>
      <dl className="m-0 grid grid-cols-2 gap-2.5">
        <div className="rounded-[14px] bg-bg px-3.5 py-3">
          <dt className="text-[13px] text-muted">{t("dashboard.rollCount")}</dt>
          <dd className="m-0 font-serif text-[30px] font-semibold">{detail.members.length}</dd>
        </div>
        <div className="rounded-[14px] bg-bg px-3.5 py-3">
          <dt className="text-[13px] text-muted">{t("dashboard.rollExclusions")}</dt>
          <dd className="m-0 font-serif text-[30px] font-semibold">{detail.exclusions.length}</dd>
        </div>
      </dl>
      <Button
        size="xl"
        onClick={onRoll}
        loading={rolling}
        disabled={reason !== null}
        aria-describedby={reason ? "roll-why" : "roll-hint"}
        icon={<Shuffle size={22} aria-hidden />}
        className={reason ? "bg-surface2 text-muted opacity-100 shadow-none" : undefined}
      >
        {t("dashboard.roll")}
      </Button>
      {reason ? (
        <div
          id="roll-why"
          role="status"
          className="flex gap-2.5 rounded-[14px] bg-accent-soft p-3.5 text-[15px] leading-normal"
        >
          <Info size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden />
          <span>
            <b>{reason.title}</b> {reason.body}
          </span>
        </div>
      ) : (
        <p id="roll-hint" className="m-0 flex gap-2 text-sm leading-normal text-muted">
          <Lock size={18} className="mt-px shrink-0" aria-hidden />
          <span>{t("dashboard.rollHint")}</span>
        </p>
      )}
      {failed ? (
        <p role="alert" className="m-0 text-sm text-danger">
          {t("errors.generic")}
        </p>
      ) : null}
    </section>
  );
}
