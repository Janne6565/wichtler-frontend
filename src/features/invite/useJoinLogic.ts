import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { joinInvite } from "@/api/generated/invites/invites";
import { useSignIn } from "@/features/auth/useSignIn";
import { problemCode } from "@/lib/apiError";
import { queryKeys } from "@/lib/queryKeys";
import { decodeToken } from "@/lib/token";
import { isNameTooLong, isPasswordLongEnough, passwordsMatch } from "@/lib/validators";
import { useAppSelector } from "@/store/hooks";
import { useInvite } from "./useInvite";

export function useJoinLogic(code: string) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const signIn = useSignIn();
  const claims = useAppSelector((state) => state.auth.claims);
  const { query, invite, unknown } = useInvite(code);

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [repeat, setRepeat] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [repeatError, setRepeatError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Already signed in to this round on this device: straight to it.
  useEffect(() => {
    if (invite && claims?.kind === "MEMBER" && claims.sessionId === invite.session.id) {
      void navigate({ to: "/runde/$sessionId", params: { sessionId: invite.session.id }, replace: true });
    }
  }, [invite, claims, navigate]);

  const join = useMutation({
    mutationFn: () => joinInvite(code, { displayName: name.trim(), password }),
    onSuccess: ({ accessToken }) => {
      signIn(accessToken);
      const sessionId = decodeToken(accessToken)?.sessionId;
      if (sessionId) void navigate({ to: "/runde/$sessionId", params: { sessionId } });
    },
    onError: (error) => {
      const errorCode = problemCode(error);
      if (errorCode === "NAME_TAKEN") setNameError(t("invite.nameTaken"));
      else if (errorCode === "INVITE_CLOSED")
        void queryClient.invalidateQueries({ queryKey: queryKeys.invite(code) });
      else if (errorCode === "SESSION_FULL")
        setFormError(t("invite.full", { name: invite?.session.organiserName ?? "" }));
      else if (errorCode === "RATE_LIMITED") setFormError(t("errors.RATE_LIMITED"));
      else setFormError(t("errors.generic"));
    },
  });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const tooLong = isNameTooLong(name);
    const short = !isPasswordLongEnough(password);
    const mismatch = !short && !passwordsMatch(password, repeat);
    setNameError(tooLong ? t("validation.nameTooLong") : null);
    setPasswordError(short ? t("validation.passwordTooShort") : null);
    setRepeatError(mismatch ? t("validation.passwordMismatch") : null);
    setFormError(null);
    if (!tooLong && !short && !mismatch) join.mutate();
  };

  const onNameChange = (value: string) => {
    setName(value);
    setNameError(null);
  };

  return {
    query,
    invite,
    unknown,
    fields: { name, password, repeat },
    setName: onNameChange,
    setPassword,
    setRepeat,
    errors: { name: nameError, password: passwordError, repeat: repeatError, form: formError },
    canSubmit: name.trim().length > 0 && password.length > 0 && repeat.length > 0,
    submitting: join.isPending,
    onSubmit,
  };
}
