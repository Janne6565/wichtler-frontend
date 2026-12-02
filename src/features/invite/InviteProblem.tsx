import { Link } from "@tanstack/react-router";
import { Lock, SearchX } from "lucide-react";
import { useTranslation } from "react-i18next";
import { buttonBase, buttonSizes, buttonVariants } from "@/components/Button";
import { cn } from "@/lib/utils";
import { AuthLayout } from "./AuthLayout";
import { CodeEntryForm } from "./CodeEntryForm";

function Medallion({ children }: { readonly children: React.ReactNode }) {
  return (
    <div className="knit flex size-32 items-center justify-center rounded-full">
      <div className="flex size-[88px] items-center justify-center rounded-full bg-surface text-accent shadow-card">
        {children}
      </div>
    </div>
  );
}

/** The invite link points at a round that has been rolled. */
export function InviteClosed({ code, sessionName }: { readonly code: string; readonly sessionName: string }) {
  const { t } = useTranslation();
  return (
    <AuthLayout>
      <div className="flex flex-col items-center gap-5 pt-10 text-center">
        <Medallion>
          <Lock size={40} strokeWidth={1.6} aria-hidden />
        </Medallion>
        <h1 className="m-0 font-serif text-[30px] leading-[1.1] font-semibold">{t("closed.title")}</h1>
        <p className="m-0 text-base leading-[1.55] text-muted">{t("closed.body", { name: sessionName })}</p>
        <Link
          to="/j/$code/anmelden"
          params={{ code }}
          className={cn(
            buttonBase,
            buttonVariants.primary,
            buttonSizes.lg,
            "mt-2 w-full hover:text-on-accent",
          )}
        >
          {t("closed.login")}
        </Link>
        <p className="m-0 text-[15px] leading-normal text-muted">{t("closed.hint")}</p>
      </div>
    </AuthLayout>
  );
}

/** Nobody has this code. Offers a second try with the typo still in the field. */
export function InviteUnknown({ code }: { readonly code: string }) {
  const { t } = useTranslation();
  return (
    <AuthLayout>
      <div className="flex flex-col items-center gap-5 pt-10 text-center">
        <Medallion>
          <SearchX size={40} strokeWidth={1.6} aria-hidden />
        </Medallion>
        <h1 className="m-0 font-serif text-[30px] leading-[1.1] font-semibold">{t("unknown.title")}</h1>
        <p className="m-0 text-base leading-[1.55] text-muted">
          {t("unknown.body")} <b className="text-ink">{t("start.example")}</b>.
        </p>
        <CodeEntryForm initial={code} />
      </div>
    </AuthLayout>
  );
}
