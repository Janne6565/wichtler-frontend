import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import {
  addExclusion,
  getAssignments,
  getSession,
  removeExclusion,
  removeMember,
  rerollSession,
  resetMemberPassword,
  revealAssignments,
  rollSession,
} from "@/api/generated/admin/admin";
import type { AdminMemberDto, AdminSessionDetailDto } from "@/api/generated/model";
import { queryKeys } from "@/lib/queryKeys";

export type DashboardDialog =
  | { kind: "reset"; member: AdminMemberDto }
  | { kind: "remove"; member: AdminMemberDto }
  | { kind: "reroll" }
  | { kind: "reveal" }
  | null;

/** All dashboard reads and writes. Every write answers with the fresh detail, which replaces the cache. */
export function useDashboardLogic(sessionId: string) {
  const queryClient = useQueryClient();
  const [dialog, setDialog] = useState<DashboardDialog>(null);

  const query = useQuery({
    queryKey: queryKeys.adminSession(sessionId),
    queryFn: () => getSession(sessionId),
  });
  const revealed = Boolean(query.data?.session.revealedAt);
  const assignments = useQuery({
    queryKey: queryKeys.adminAssignments(sessionId),
    queryFn: () => getAssignments(sessionId),
    enabled: revealed,
  });

  const applyDetail = (detail: AdminSessionDetailDto) => {
    queryClient.setQueryData(queryKeys.adminSession(sessionId), detail);
    void queryClient.invalidateQueries({ queryKey: queryKeys.adminSessionList() });
  };

  const addEx = useMutation({
    mutationFn: (pair: { a: string; b: string }) =>
      addExclusion(sessionId, { memberAId: pair.a, memberBId: pair.b }),
    onSuccess: applyDetail,
  });
  const removeEx = useMutation({
    mutationFn: (id: string) => removeExclusion(sessionId, id),
    onSuccess: applyDetail,
  });
  const remove = useMutation({
    mutationFn: (memberId: string) => removeMember(sessionId, memberId),
    onSuccess: (detail) => {
      applyDetail(detail);
      setDialog(null);
    },
  });
  const reset = useMutation({ mutationFn: (memberId: string) => resetMemberPassword(sessionId, memberId) });
  const roll = useMutation({ mutationFn: () => rollSession(sessionId), onSuccess: applyDetail });
  const reroll = useMutation({
    mutationFn: () => rerollSession(sessionId),
    onSuccess: (detail) => {
      applyDetail(detail);
      void queryClient.invalidateQueries({ queryKey: queryKeys.adminAssignments(sessionId) });
      setDialog(null);
    },
  });
  const reveal = useMutation({
    mutationFn: () => revealAssignments(sessionId),
    onSuccess: (list) => {
      queryClient.setQueryData(queryKeys.adminAssignments(sessionId), list);
      void queryClient.invalidateQueries({ queryKey: queryKeys.adminSession(sessionId) });
      setDialog(null);
    },
  });

  const openDialog = (next: DashboardDialog) => {
    reset.reset();
    remove.reset();
    reroll.reset();
    reveal.reset();
    setDialog(next);
  };

  return {
    query,
    detail: query.data,
    assignments: assignments.data,
    assignmentsLoading: assignments.isLoading,
    dialog,
    openDialog,
    closeDialog: () => setDialog(null),
    mutations: { addEx, removeEx, remove, reset, roll, reroll, reveal },
  };
}

export type DashboardLogic = ReturnType<typeof useDashboardLogic>;
