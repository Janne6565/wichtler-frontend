import { PageError, PageLoading } from "@/components/QueryState";
import { AssignmentView } from "./AssignmentView";
import { MemberShell } from "./MemberShell";
import { RevealView } from "./RevealView";
import { useMemberHomeLogic } from "./useMemberHomeLogic";
import { WaitingView } from "./WaitingView";

export function MemberHomePage({ sessionId }: { readonly sessionId: string }) {
  const { query, view, stage, onContinue, continuing } = useMemberHomeLogic(sessionId);
  return (
    <MemberShell sessionId={sessionId}>
      {query.isLoading ? <PageLoading /> : null}
      {query.isError && !view ? <PageError onRetry={() => void query.refetch()} /> : null}
      {view && stage === "waiting" ? <WaitingView view={view} /> : null}
      {view && stage === "reveal" ? (
        <RevealView view={view} onContinue={onContinue} continuing={continuing} />
      ) : null}
      {view && stage === "assignment" ? <AssignmentView view={view} /> : null}
    </MemberShell>
  );
}
