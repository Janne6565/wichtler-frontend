import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { AuthLayout } from "@/features/invite/AuthLayout";
import { CodeEntryForm } from "@/features/invite/CodeEntryForm";

/** Landing page for anybody without a link: type the two-word code. */
export function StartPage() {
  const { t } = useTranslation();
  return (
    <AuthLayout
      footer={
        <p className="m-0 text-center text-[15px] text-muted">
          {t("start.organiser")}{" "}
          <Link to="/admin" className="font-semibold">
            {t("start.organiserLink")}
          </Link>
        </p>
      }
    >
      <div className="flex flex-col items-center gap-5 pt-10 text-center">
        <div className="knit flex size-32 items-center justify-center rounded-full">
          <div className="flex size-[88px] items-center justify-center rounded-full bg-surface shadow-card">
            <svg width="30" height="40" viewBox="0 0 22 30" aria-hidden="true" className="animate-flick">
              <path
                d="M11 1C13 8 19 11 19 19a8 8 0 0 1-16 0c0-4 2.5-6.5 4-8 .4 2.6 1.8 3.8 3 3.8C9.5 10 10 5.5 11 1z"
                fill="#E9A23B"
              />
              <path
                d="M11 12c1 3 3.5 4.5 3.5 8a3.5 3.5 0 0 1-7 0c0-2 1-3 2-4 .2 1 .8 1.6 1.3 1.6-.3-2.1 0-4 .2-5.6z"
                fill="#FCE3A6"
              />
            </svg>
          </div>
        </div>
        <h1 className="m-0 font-serif text-[34px] leading-[1.08] font-semibold">{t("start.title")}</h1>
        <p className="m-0 text-base leading-[1.55] text-muted">
          {t("start.body")} <b className="text-ink">{t("start.example")}</b>.
        </p>
        <CodeEntryForm />
      </div>
    </AuthLayout>
  );
}
