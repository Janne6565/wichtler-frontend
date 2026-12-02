import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useCallback } from "react";
import { logout } from "@/api/generated/auth/auth";
import { signedOut } from "@/store/authSlice";
import { useAppDispatch } from "@/store/hooks";

/** Clears the refresh cookie, the in-memory token and every cached answer, then goes home. */
export function useSignOut(): () => Promise<void> {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useCallback(async () => {
    try {
      await logout();
    } finally {
      dispatch(signedOut());
      queryClient.clear();
      void navigate({ to: "/" });
    }
  }, [dispatch, queryClient, navigate]);
}
