import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { queryKeys } from "@/lib/queryKeys";
import { useMemberView } from "./useMemberView";

export type MemberStage = "waiting" | "reveal" | "assignment";

/**
 * Picks the screen. The reveal stays on screen until the member moves on, even though opening
 * the envelope already changed the server state underneath it.
 */
export function useMemberHomeLogic(sessionId: string) {
  const queryClient = useQueryClient();
  const query = useMemberView(sessionId);
  const view = query.data;
  const unopened = view?.session.status === "ROLLED" && !view.me.envelopeOpenedAt;
  const [revealing, setRevealing] = useState(false);
  const [continuing, setContinuing] = useState(false);

  useEffect(() => {
    if (unopened) setRevealing(true);
  }, [unopened]);

  const onContinue = () => {
    setContinuing(true);
    void queryClient.invalidateQueries({ queryKey: queryKeys.memberView(sessionId) }).finally(() => {
      setContinuing(false);
      setRevealing(false);
    });
  };

  let stage: MemberStage = "waiting";
  if (view?.session.status === "ROLLED") stage = revealing || unopened ? "reveal" : "assignment";

  return { query, view, stage, onContinue, continuing };
}
