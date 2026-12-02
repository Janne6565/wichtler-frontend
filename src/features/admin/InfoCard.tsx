import { useTranslation } from "react-i18next";
import type { SessionInfoDto } from "@/api/generated/model";
import { SectionLabel } from "@/components/Chip";

export function InfoCard({ session }: { readonly session: SessionInfoDto }) {
  const { t } = useTranslation();
  return (
    <section className="flex flex-col gap-2.5 rounded-[22px] bg-surface2 p-5">
      <SectionLabel>{t("dashboard.infoTitle")}</SectionLabel>
      {session.location ? (
        <p className="m-0 text-[15px] leading-normal">
          <b>{t("dashboard.infoLocation")}</b> {session.location}
        </p>
      ) : null}
      {session.note ? (
        <p className="m-0 text-[15px] leading-normal whitespace-pre-line">
          <b>{t("dashboard.infoNote")}</b> {session.note}
        </p>
      ) : null}
      {!session.location && !session.note ? (
        <p className="m-0 text-[15px] leading-normal text-muted">{t("dashboard.infoNone")}</p>
      ) : null}
    </section>
  );
}
