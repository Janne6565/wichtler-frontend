import { createFileRoute } from "@tanstack/react-router";
import { SessionsPage } from "@/features/admin/SessionsPage";
import { requireAdmin } from "@/lib/guards";

export const Route = createFileRoute("/admin/")({
  beforeLoad: requireAdmin,
  component: SessionsPage,
});
