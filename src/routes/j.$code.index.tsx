import { createFileRoute } from "@tanstack/react-router";
import { JoinPage } from "@/features/invite/JoinPage";

export const Route = createFileRoute("/j/$code/")({
  component: function JoinRoute() {
    const { code } = Route.useParams();
    return <JoinPage code={code.toLowerCase()} />;
  },
});
