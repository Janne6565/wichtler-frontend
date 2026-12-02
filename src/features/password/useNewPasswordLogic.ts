import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { changePassword } from "@/api/generated/auth/auth";
import { useSignIn } from "@/features/auth/useSignIn";
import { problemCode } from "@/lib/apiError";
import { decodeToken } from "@/lib/token";
import { isPasswordLongEnough, passwordsMatch } from "@/lib/validators";

export function useNewPasswordLogic() {
  const navigate = useNavigate();
  const signIn = useSignIn();
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");

  const save = useMutation({
    mutationFn: () => changePassword({ newPassword: password }),
    onSuccess: ({ accessToken }) => {
      signIn(accessToken);
      const sessionId = decodeToken(accessToken)?.sessionId;
      if (sessionId) void navigate({ to: "/runde/$sessionId", params: { sessionId }, replace: true });
    },
  });

  const longEnough = isPasswordLongEnough(password);
  const matches = passwordsMatch(password, repeat);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (longEnough && matches) save.mutate();
  };

  const errorCode = save.isError ? problemCode(save.error) : null;

  return {
    password,
    repeat,
    setPassword,
    setRepeat,
    checks: { longEnough, matches },
    canSubmit: longEnough && matches,
    submitting: save.isPending,
    unchanged: errorCode === "PASSWORD_UNCHANGED",
    failed: save.isError && errorCode !== "PASSWORD_UNCHANGED",
    onSubmit,
  };
}
