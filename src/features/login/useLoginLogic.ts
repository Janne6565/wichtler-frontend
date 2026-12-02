import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { memberLogin } from "@/api/generated/auth/auth";
import { useSignIn } from "@/features/auth/useSignIn";
import { useInvite } from "@/features/invite/useInvite";
import { problemCode } from "@/lib/apiError";
import { decodeToken } from "@/lib/token";

export function useLoginLogic(code: string) {
  const navigate = useNavigate();
  const signIn = useSignIn();
  const { query, invite, unknown } = useInvite(code);
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const login = useMutation({
    mutationFn: () => memberLogin({ inviteCode: code, displayName: name.trim(), password }),
    onSuccess: ({ accessToken }) => {
      signIn(accessToken);
      const claims = decodeToken(accessToken);
      if (claims?.mustChangePassword) void navigate({ to: "/passwort" });
      else if (claims?.sessionId)
        void navigate({ to: "/runde/$sessionId", params: { sessionId: claims.sessionId } });
    },
  });

  const errorCode = login.isError ? (problemCode(login.error) ?? "UNKNOWN") : null;

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    login.mutate();
  };

  return {
    query,
    invite,
    unknown,
    name,
    password,
    setName,
    setPassword,
    wrongCredentials: errorCode === "INVALID_CREDENTIALS",
    otherErrorCode: errorCode !== null && errorCode !== "INVALID_CREDENTIALS" ? errorCode : null,
    canSubmit: name.trim().length > 0 && password.length > 0,
    submitting: login.isPending,
    onSubmit,
  };
}
