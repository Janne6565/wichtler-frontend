import { createFileRoute } from "@tanstack/react-router";
import { DashboardPage } from "@/features/admin/DashboardPage";
import { requireAdmin } from "@/lib/guards";

export const Route = createFileRoute("/admin/$sessionId/")({
  beforeLoad: requireAdmin,
  component: function DashboardRoute() {
    const { sessionId } = Route.useParams();
    return <DashboardPage sessionId={sessionId} />;
  },
});
