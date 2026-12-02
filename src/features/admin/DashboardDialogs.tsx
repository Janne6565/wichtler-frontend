import { Check, Copy, Eye, Info, KeyRound, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { Dialog } from "@/components/Dialog";
import type { DashboardLogic } from "./useDashboardLogic";

function ErrorLine({ show }: { readonly show: boolean }) {
  const { t } = useTranslation();
  return show ? (
    <p role="alert" className="m-0 text-sm text-danger">
      {t("errors.generic")}
    </p>
  ) : null;
}

function CopyButton({ value }: { readonly value: string }) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="outline"
      className="h-[46px] text-[15px]"
      icon={copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
      onClick={() => void navigator.clipboard.writeText(value).then(() => setCopied(true))}
    >
      {copied ? t("common.copied") : t("common.copy")}
    </Button>
  );
}

/**
 * Resetting is deliberate: the dialog asks first, then shows the one-time password once.
 * Closing the dialog forgets it.
 */
function ResetPasswordDialog({ logic }: { readonly logic: DashboardLogic }) {
  const { t } = useTranslation();
  const dialog = logic.dialog;
  const reset = logic.mutations.reset;
  if (dialog?.kind !== "reset") return null;
  const name = dialog.member.displayName;
  const otp = reset.data?.oneTimePassword;
  return (
    <Dialog
      open
      onOpenChange={(open) => !open && logic.closeDialog()}
      icon={<KeyRound size={26} aria-hidden />}
      iconTone="accent"
      title={t("dialogs.pwTitle", { name })}
      description={otp ? t("dialogs.pwBody", { name }) : t("dialogs.pwIntro", { name })}
      actions={
        otp ? (
          <Button onClick={logic.closeDialog}>{t("dialogs.done")}</Button>
        ) : (
          <>
            <Button variant="outline" className="font-semibold" onClick={logic.closeDialog}>
              {t("common.cancel")}
            </Button>
            <Button loading={reset.isPending} onClick={() => reset.mutate(dialog.member.id)}>
              {t("dialogs.pwGenerate")}
            </Button>
          </>
        )
      }
    >
      {otp ? (
        <>
          <div className="flex flex-col items-center gap-3.5 rounded-[18px] border-2 border-dashed border-line bg-bg p-5">
            <span className="text-[13px] font-bold tracking-[0.08em] text-muted uppercase">
              {t("dialogs.pwLabel", { name })}
            </span>
            <span className="text-center text-[clamp(26px,7vw,38px)] font-bold tracking-[0.04em] tabular-nums break-all">
              {otp}
            </span>
            <CopyButton value={otp} />
          </div>
          <p className="m-0 flex gap-2 text-sm leading-normal text-muted">
            <Info size={18} className="mt-px shrink-0" aria-hidden />
            <span>{t("dialogs.pwShownOnce")}</span>
          </p>
        </>
      ) : null}
      <ErrorLine show={reset.isError} />
    </Dialog>
  );
}

function RemoveMemberDialog({ logic }: { readonly logic: DashboardLogic }) {
  const { t } = useTranslation();
  const dialog = logic.dialog;
  const remove = logic.mutations.remove;
  if (dialog?.kind !== "remove") return null;
  const name = dialog.member.displayName;
  return (
    <Dialog
      open
      onOpenChange={(open) => !open && logic.closeDialog()}
      icon={<Trash2 size={26} aria-hidden />}
      iconTone="danger"
      title={t("dialogs.removeTitle", { name })}
      description={t("dialogs.removeBody", { name })}
      actions={
        <>
          <Button variant="outline" className="font-semibold" onClick={logic.closeDialog}>
            {t("common.cancel")}
          </Button>
          <Button variant="danger" loading={remove.isPending} onClick={() => remove.mutate(dialog.member.id)}>
            {t("dialogs.removeConfirm")}
          </Button>
        </>
      }
    >
      <ErrorLine show={remove.isError} />
    </Dialog>
  );
}

function RerollDialog({
  logic,
  memberCount,
}: {
  readonly logic: DashboardLogic;
  readonly memberCount: number;
}) {
  const { t } = useTranslation();
  const [ack, setAck] = useState(false);
  const reroll = logic.mutations.reroll;
  if (logic.dialog?.kind !== "reroll") return null;
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) {
          setAck(false);
          logic.closeDialog();
        }
      }}
      icon={<RotateCcw size={26} aria-hidden />}
      iconTone="danger"
      title={t("dialogs.rerollTitle")}
      description={t("dialogs.rerollBody")}
      actions={
        <>
          <Button variant="outline" className="font-semibold" onClick={logic.closeDialog}>
            {t("common.cancel")}
          </Button>
          <Button variant="danger" loading={reroll.isPending} disabled={!ack} onClick={() => reroll.mutate()}>
            {t("dialogs.rerollConfirm")}
          </Button>
        </>
      }
    >
      <label
        htmlFor="reroll-ack"
        className="flex cursor-pointer items-start gap-3 rounded-[14px] bg-danger-soft px-4 py-3.5 text-[15px] leading-[1.45] font-semibold"
      >
        <input
          id="reroll-ack"
          type="checkbox"
          checked={ack}
          onChange={(event) => setAck(event.target.checked)}
          className="m-0 size-[22px] shrink-0 accent-danger"
        />
        {t("dialogs.rerollAck", { count: memberCount })}
      </label>
      <ErrorLine show={reroll.isError} />
    </Dialog>
  );
}

function RevealDialog({ logic }: { readonly logic: DashboardLogic }) {
  const { t } = useTranslation();
  const reveal = logic.mutations.reveal;
  if (logic.dialog?.kind !== "reveal") return null;
  return (
    <Dialog
      open
      onOpenChange={(open) => !open && logic.closeDialog()}
      icon={<Eye size={26} aria-hidden />}
      iconTone="neutral"
      title={t("dialogs.revealTitle")}
      description={t("dialogs.revealBody")}
      actions={
        <>
          <Button variant="outline" className="font-semibold" onClick={logic.closeDialog}>
            {t("common.cancel")}
          </Button>
          <Button variant="ink" loading={reveal.isPending} onClick={() => reveal.mutate()}>
            {t("dialogs.revealConfirm")}
          </Button>
        </>
      }
    >
      <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px] leading-[1.45]">
        {[t("dialogs.revealPoint1"), t("dialogs.revealPoint2"), t("dialogs.revealPoint3")].map((point) => (
          <li key={point} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
            {point}
          </li>
        ))}
      </ul>
      <ErrorLine show={reveal.isError} />
    </Dialog>
  );
}

export function DashboardDialogs({
  logic,
  memberCount,
}: {
  readonly logic: DashboardLogic;
  readonly memberCount: number;
}) {
  return (
    <>
      <ResetPasswordDialog logic={logic} />
      <RemoveMemberDialog logic={logic} />
      <RerollDialog logic={logic} memberCount={memberCount} />
      <RevealDialog logic={logic} />
    </>
  );
}
