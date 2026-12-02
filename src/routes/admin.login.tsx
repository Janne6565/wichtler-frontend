import { createFileRoute, redirect } from "@tanstack/react-router";
import { AdminLoginPage } from "@/features/admin/AdminLoginPage";
import { store } from "@/store";

export const Route = createFileRoute("/admin/login")({
  validateSearch: (search: Record<string, unknown>): { error?: string } =>
    typeof search.error === "string" ? { error: search.error } : {},
  beforeLoad: () => {
    if (store.getState().auth.claims?.kind === "ADMIN") throw redirect({ to: "/admin" });
  },
  component: function AdminLoginRoute() {
    const { error } = Route.useSearch();
    return <AdminLoginPage error={error} />;
  },
});
