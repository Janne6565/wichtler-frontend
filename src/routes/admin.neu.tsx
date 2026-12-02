import { createFileRoute } from "@tanstack/react-router";
import { SessionFormPage } from "@/features/admin/SessionFormPage";
import { requireAdmin } from "@/lib/guards";

export const Route = createFileRoute("/admin/neu")({
  beforeLoad: requireAdmin,
  component: () => <SessionFormPage />,
});
