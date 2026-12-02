import { useNavigate } from "@tanstack/react-router";
import { type FormEvent, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { inputClass } from "@/components/FormField";
import { normaliseCode } from "@/lib/validators";

/** "Code eingeben" + "Los". Used on the start page and when a code is unknown. */
export function CodeEntryForm({ initial = "" }: { readonly initial?: string }) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [code, setCode] = useState(initial);
  const canSubmit = normaliseCode(code).length > 0;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (canSubmit) void navigate({ to: "/j/$code", params: { code: normaliseCode(code) } });
  };

  return (
    <form onSubmit={submit} className="flex w-full flex-col gap-2.5 text-left">
      <label htmlFor="code-entry" className="text-[15px] font-semibold">
        {t("start.codeLabel")}
      </label>
      <div className="flex gap-2.5">
        <input
          id="code-entry"
          type="text"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder={t("start.example")}
          className={`${inputClass} min-w-0 grow`}
        />
        <Button type="submit" disabled={!canSubmit} className="h-[52px] rounded-xl px-5 text-[17px]">
          {t("start.go")}
        </Button>
      </div>
    </form>
  );
}
