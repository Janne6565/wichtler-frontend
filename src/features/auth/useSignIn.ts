import { useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { tokenReceived } from "@/store/authSlice";
import { useAppDispatch } from "@/store/hooks";

/** Stores a fresh access token and drops answers cached for whoever was signed in before. */
export function useSignIn(): (accessToken: string) => void {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  return useCallback(
    (accessToken: string) => {
      queryClient.clear();
      dispatch(tokenReceived(accessToken));
    },
    [dispatch, queryClient],
  );
}
