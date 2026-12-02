import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useRef, useState } from "react";
import { openEnvelope } from "@/api/generated/member/member";

/** 0 sealed, 1 flap open, 2 card pulled out, 3 card resting in front. Timings from the design. */
export type RevealStage = 0 | 1 | 2 | 3;

const PULL_MS = 600;
const SETTLE_MS = 1300;

export function useRevealLogic(sessionId: string) {
  const [stage, setStage] = useState<RevealStage>(0);
  const timers = useRef<number[]>([]);
  const record = useMutation({ mutationFn: () => openEnvelope(sessionId) });

  const clearTimers = useCallback(() => {
    for (const timer of timers.current) globalThis.clearTimeout(timer);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const open = useCallback(() => {
    if (stage > 0) return;
    setStage(1);
    timers.current = [
      globalThis.setTimeout(() => setStage(2), PULL_MS),
      globalThis.setTimeout(() => setStage(3), SETTLE_MS),
    ];
    // Recorded for the organiser's "opened" count. Failure does not block the reveal.
    if (!record.isSuccess) record.mutate();
  }, [stage, record]);

  const reset = useCallback(() => {
    clearTimers();
    setStage(0);
  }, [clearTimers]);

  return { stage, open, reset, done: stage === 3 };
}
