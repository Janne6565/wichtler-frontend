import { createFileRoute } from "@tanstack/react-router";
import { MemberHomePage } from "@/features/member/MemberHomePage";
import { requireParticipant } from "@/lib/guards";

export const Route = createFileRoute("/runde/$sessionId")({
  beforeLoad: ({ params }) => requireParticipant(params.sessionId),
  component: function MemberRoute() {
    const { sessionId } = Route.useParams();
    return <MemberHomePage sessionId={sessionId} />;
  },
});
