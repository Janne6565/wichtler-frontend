import { createFileRoute, redirect } from "@tanstack/react-router";
import { NewPasswordPage } from "@/features/password/NewPasswordPage";
import { store } from "@/store";

export const Route = createFileRoute("/passwort")({
  beforeLoad: () => {
    const claims = store.getState().auth.claims;
    if (claims?.kind !== "MEMBER" || !claims.mustChangePassword) throw redirect({ to: "/" });
  },
  component: NewPasswordPage,
});
