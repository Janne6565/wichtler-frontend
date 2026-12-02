import { ArrowLeftRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import type { AdminMemberDto, ExclusionDto } from "@/api/generated/model";
import { Button } from "@/components/Button";
import { cn } from "@/lib/utils";

interface ExclusionsCardProps {
  readonly members: AdminMemberDto[];
  readonly exclusions: ExclusionDto[];
  /** The member the roll check names as blocked; their pairs are highlighted. */
  readonly blockedName: string | null;
  readonly onAdd: (a: string, b: string) => void;
  readonly adding: boolean;
  readonly addErrorCode: string | null;
  readonly onRemove: (id: string) => void;
  readonly removingId: string | null;
}

const selectClass =
  "h-12 w-full rounded-xl border-[1.5px] border-line bg-bg px-3 text-base text-ink disabled:opacity-45";

export function ExclusionsCard(props: ExclusionsCardProps) {
  const { t } = useTranslation();
  const { members, exclusions } = props;
  const [a, setA] = useState("");
  const [b, setB] = useState("");

  // Keep the pickers on existing members when the list changes.
  useEffect(() => {
    const ids = members.map((m) => m.id);
    if (!ids.includes(a)) setA(ids[0] ?? "");
    if (!ids.includes(b)) setB(ids[1] ?? "");
  }, [members, a, b]);

  const tooFew = members.length < 2;
  const exists = exclusions.some(
    (e) => (e.memberAId === a && e.memberBId === b) || (e.memberAId === b && e.memberBId === a),
  );
  const canAdd = !tooFew && a !== "" && b !== "" && a !== b && !exists;

  const options = members.length ? (
    members.map((member) => (
      <option key={member.id} value={member.id}>
        {member.displayName}
      </option>
    ))
  ) : (
    <option value="">{t("dashboard.exNobody")}</option>
  );

  return (
    <section
      aria-labelledby="exclusions-title"
      className="flex flex-col gap-3.5 rounded-[22px] border border-line bg-surface px-6 pt-5 pb-6"
    >
      <div className="flex flex-col gap-1">
        <h2 id="exclusions-title" className="m-0 font-serif text-2xl font-semibold">
          {t("dashboard.exTitle")}
        </h2>
        <p className="m-0 text-[15px] leading-normal text-muted">{t("dashboard.exBody")}</p>
      </div>
      <div className="flex flex-wrap items-end gap-2.5">
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="ex-a" className="text-sm font-semibold">
            {t("dashboard.exPerson")}
          </label>
          <select
            id="ex-a"
            value={a}
            onChange={(e) => setA(e.target.value)}
            disabled={tooFew}
            className={selectClass}
          >
            {options}
          </select>
        </div>
        <span aria-hidden="true" className="inline-flex h-12 items-center text-muted">
          <ArrowLeftRight size={20} />
        </span>
        <div className="flex flex-[1_1_160px] flex-col gap-1.5">
          <label htmlFor="ex-b" className="text-sm font-semibold">
            {t("dashboard.exNot")}
          </label>
          <select
            id="ex-b"
            value={b}
            onChange={(e) => setB(e.target.value)}
            disabled={tooFew}
            className={selectClass}
          >
            {options}
          </select>
        </div>
        <Button
          variant="inkOutline"
          onClick={() => props.onAdd(a, b)}
          loading={props.adding}
          disabled={!canAdd}
          className="h-12"
        >
          {t("dashboard.exAdd")}
        </Button>
      </div>
      {props.addErrorCode ? (
        <p role="alert" className="m-0 text-sm text-danger">
          {props.addErrorCode === "EXCLUSION_EXISTS" ? t("errors.EXCLUSION_EXISTS") : t("errors.generic")}
        </p>
      ) : null}
      {exclusions.length === 0 ? (
        <p className="m-0 text-[15px] text-muted">{t("dashboard.exNone")}</p>
      ) : (
        <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
          {exclusions.map((ex) => {
            const hot =
              props.blockedName !== null &&
              (ex.memberAName === props.blockedName || ex.memberBName === props.blockedName);
            return (
              <li
                key={ex.id}
                className={cn(
                  "inline-flex h-11 items-center gap-2 rounded-full border py-0 pr-1 pl-3.5 text-[15px] font-bold",
                  hot ? "border-danger bg-danger-soft" : "border-transparent bg-surface2",
                )}
              >
                {ex.memberAName}
                <ArrowLeftRight size={16} className="text-muted" aria-hidden />
                {ex.memberBName}
                <Button
                  variant="ghost"
                  aria-label={t("dashboard.exRemove", { a: ex.memberAName, b: ex.memberBName })}
                  onClick={() => props.onRemove(ex.id)}
                  loading={props.removingId === ex.id}
                  className="size-9 rounded-full p-0 no-underline"
                  icon={<X size={18} aria-hidden />}
                />
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
