import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { createSession, updateSession } from "@/api/generated/admin/admin";
import type { AdminSessionDetailDto, SessionAction } from "@/api/generated/model";
import { problemCode } from "@/lib/apiError";
import { queryKeys } from "@/lib/queryKeys";
import { parseBudget } from "@/lib/validators";

export interface SessionFormFields {
  name: string;
  budget: string;
  date: string;
  time: string;
  location: string;
  note: string;
  self: boolean;
}

function initialFields(existing?: AdminSessionDetailDto): SessionFormFields {
  if (!existing) return { name: "", budget: "20", date: "", time: "", location: "", note: "", self: true };
  const s = existing.session;
  return {
    name: s.name,
    budget: String(s.budget).replace(".", ","),
    date: s.giftDate,
    time: s.giftTime?.slice(0, 5) ?? "",
    location: s.location ?? "",
    note: s.note ?? "",
    self: existing.adminParticipates,
  };
}

export function useSessionFormLogic(existing?: AdminSessionDetailDto) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [fields, setFields] = useState<SessionFormFields>(() => initialFields(existing));
  const [budgetError, setBudgetError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const set = <K extends keyof SessionFormFields>(key: K, value: SessionFormFields[K]) =>
    setFields((current) => ({ ...current, [key]: value }));

  const save = useMutation({
    mutationFn: (action: SessionAction) =>
      existing ? updateSession(existing.session.id, action) : createSession(action),
    onSuccess: (detail) => {
      queryClient.setQueryData(queryKeys.adminSession(detail.session.id), detail);
      void queryClient.invalidateQueries({ queryKey: queryKeys.adminSessionList() });
      void navigate({ to: "/admin/$sessionId", params: { sessionId: detail.session.id } });
    },
    onError: (error) => {
      const code = problemCode(error);
      setFormError(
        code === "NAME_TAKEN"
          ? t("sessionForm.nameTaken")
          : code === "SESSION_NOT_OPEN"
            ? t("sessionForm.selfLocked")
            : t("errors.generic"),
      );
    },
  });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const budget = parseBudget(fields.budget);
    setBudgetError(budget === null ? t("sessionForm.budgetInvalid") : null);
    setFormError(null);
    if (budget === null) return;
    save.mutate({
      name: fields.name.trim(),
      budget,
      giftDate: fields.date,
      giftTime: fields.time ? `${fields.time}:00` : null,
      location: fields.location.trim() || null,
      note: fields.note.trim() || null,
      adminParticipates: fields.self,
    });
  };

  return {
    fields,
    set,
    budgetError,
    formError,
    selfLocked: existing?.session.status === "ROLLED",
    canSubmit: fields.name.trim().length > 0 && fields.budget.trim().length > 0 && fields.date.length > 0,
    saving: save.isPending,
    onSubmit,
    previewBudget: parseBudget(fields.budget),
  };
}
