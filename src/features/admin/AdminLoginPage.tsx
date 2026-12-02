import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { type FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { devAdminLogin } from "@/api/generated/dev/dev";
import { Button, buttonBase, buttonSizes, buttonVariants } from "@/components/Button";
import { ErrorBanner } from "@/components/ErrorBanner";
import { FormField, inputClass } from "@/components/FormField";
import { useSignIn } from "@/features/auth/useSignIn";
import { AuthLayout } from "@/features/invite/AuthLayout";
import { cn } from "@/lib/utils";

/** Local development only: the backend's dev profile signs in organisers without SSO. */
function DevLogin() {
  const { t } = useTranslation();
  const signIn = useSignIn();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const login = useMutation({
    mutationFn: () => devAdminLogin({ displayName: name.trim() }),
    onSuccess: ({ accessToken }) => {
      signIn(accessToken);
      void navigate({ to: "/admin" });
    },
  });
  const submit = (event: FormEvent) => {
    event.preventDefault();
    login.mutate();
  };
  return (
    <form
      onSubmit={submit}
      className="flex flex-col gap-3 rounded-2xl border-2 border-dashed border-line p-4"
    >
      <span className="text-[13px] font-bold tracking-[0.08em] text-muted uppercase">
        {t("adminLogin.devTitle")}
      </span>
      <FormField id="dev-name" label={t("adminLogin.devName")}>
        <input
          id="dev-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={inputClass}
        />
      </FormField>
      <Button type="submit" variant="outline" loading={login.isPending} disabled={name.trim().length === 0}>
        {t("adminLogin.devSubmit")}
      </Button>
    </form>
  );
}

export function AdminLoginPage({ error }: { readonly error?: string }) {
  const { t } = useTranslation();
  return (
    <AuthLayout>
      <div className="flex flex-col gap-[22px] pt-10">
        <div className="flex size-16 items-center justify-center rounded-[20px] bg-accent-soft text-accent">
          <ShieldCheck size={30} aria-hidden />
        </div>
        <div className="flex flex-col gap-2.5">
          <h1 className="m-0 font-serif text-[34px] leading-[1.08] font-semibold">{t("adminLogin.title")}</h1>
          <p className="m-0 text-base leading-normal text-muted">{t("adminLogin.body")}</p>
        </div>
        {error === "noAccess" ? <ErrorBanner title={t("adminLogin.errorNoAccess")} /> : null}
        {error && error !== "noAccess" ? <ErrorBanner title={t("adminLogin.errorFailed")} /> : null}
        {/* A full navigation, not XHR: the backend answers with a redirect to Authentik. */}
        <a
          href="/api/v1/auth/oauth/authentik/authorize"
          className={cn(buttonBase, buttonVariants.primary, buttonSizes.lg, "hover:text-on-accent")}
        >
          {t("adminLogin.sso")}
        </a>
        {import.meta.env.DEV ? <DevLogin /> : null}
      </div>
    </AuthLayout>
  );
}
