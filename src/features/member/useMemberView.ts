import { useQuery } from "@tanstack/react-query";
import { getMemberView } from "@/api/generated/member/member";
import { queryKeys } from "@/lib/queryKeys";

const WAITING_POLL_MS = 30_000;

/** Polls while the round is open, so a waiting member sees the roll without reloading. */
export function useMemberView(sessionId: string) {
  return useQuery({
    queryKey: queryKeys.memberView(sessionId),
    queryFn: () => getMemberView(sessionId),
    refetchInterval: (query) => (query.state.data?.session.status === "OPEN" ? WAITING_POLL_MS : false),
  });
}
