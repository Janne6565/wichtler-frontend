import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { getSession } from "@/api/generated/admin/admin";
import { PageError, PageLoading } from "@/components/QueryState";
import { AdminShell } from "@/features/admin/AdminShell";
import { SessionFormPage } from "@/features/admin/SessionFormPage";
import { requireAdmin } from "@/lib/guards";
import { queryKeys } from "@/lib/queryKeys";

function EditRoute() {
  const { sessionId } = Route.useParams();
  const query = useQuery({
    queryKey: queryKeys.adminSession(sessionId),
    queryFn: () => getSession(sessionId),
  });
  if (query.data) return <SessionFormPage existing={query.data} />;
  return (
    <AdminShell>
      {query.isError ? <PageError onRetry={() => void query.refetch()} /> : <PageLoading />}
    </AdminShell>
  );
}

export const Route = createFileRoute("/admin/$sessionId/bearbeiten")({
  beforeLoad: requireAdmin,
  component: EditRoute,
});
