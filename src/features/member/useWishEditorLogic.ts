import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { updateWish } from "@/api/generated/member/member";
import { queryKeys } from "@/lib/queryKeys";
import { WISH_MAX } from "@/lib/validators";

export function useWishEditorLogic(sessionId: string, savedWish: string | null | undefined) {
  const queryClient = useQueryClient();
  const [draft, setDraft] = useState<string | null>(null);
  const value = draft ?? savedWish ?? "";
  const dirty = draft !== null && draft !== (savedWish ?? "");

  const save = useMutation({
    mutationFn: () => updateWish(sessionId, { wish: value }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.memberView(sessionId) });
      setDraft(null);
    },
  });

  return {
    value,
    onChange: (next: string) => setDraft(next.slice(0, WISH_MAX)),
    count: value.length,
    max: WISH_MAX,
    dirty,
    saving: save.isPending,
    failed: save.isError,
    onSave: () => save.mutate(),
  };
}
