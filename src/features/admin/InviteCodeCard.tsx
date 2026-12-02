import { Check, Copy, Link2, Share2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";
import { SectionLabel } from "@/components/Chip";

function inviteUrl(code: string): string {
  return `${globalThis.location.origin}/j/${code}`;
}

/** The word code, big enough to read out across a room, plus copy and share. */
export function InviteCodeCard({
  code,
  sessionName,
}: {
  readonly code: string;
  readonly sessionName: string;
}) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => globalThis.clearTimeout(timer.current), []);
  const words = code.split("-");
  const spoken = words.join(`, ${t("dashboard.dash")}, `);
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";

  const copy = async () => {
    await navigator.clipboard.writeText(inviteUrl(code));
    setCopied(true);
    globalThis.clearTimeout(timer.current);
    timer.current = globalThis.setTimeout(() => setCopied(false), 1800);
  };

  const share = () => {
    void navigator
      .share({
        title: sessionName,
        text: t("dashboard.shareText", { name: sessionName }),
        url: inviteUrl(code),
      })
      .catch(() => undefined);
  };

  return (
    <section
      aria-labelledby="invite-title"
      className="overflow-hidden rounded-[26px] border border-line bg-surface shadow-card"
    >
      <div aria-hidden="true" className="knit h-3.5" />
      <div className="flex flex-col gap-[18px] px-5 pt-[26px] pb-7 sm:px-7">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <SectionLabel id="invite-title">{t("dashboard.inviteTitle")}</SectionLabel>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-good">
            <span className="size-2 rounded-full bg-good" />
            {t("dashboard.linkOpen")}
          </span>
        </div>
        <p className="m-0 font-serif text-[clamp(44px,9vw,72px)] leading-none font-semibold tracking-[-0.02em] [overflow-wrap:anywhere] text-accent italic">
          {words.map((word, index) => (
            <span key={word}>
              {index > 0 ? <span className="px-1 text-line not-italic">-</span> : null}
              {word}
            </span>
          ))}
        </p>
        <p className="m-0 text-[15px] text-muted">{t("dashboard.readAloud", { spoken })}</p>
        <div className="flex flex-wrap items-stretch gap-2.5">
          <div className="flex h-[52px] min-w-0 flex-[1_1_280px] items-center gap-2.5 rounded-[14px] border-[1.5px] border-line bg-bg px-4 text-base">
            <Link2 size={18} className="shrink-0 text-muted" aria-hidden />
            <span className="truncate">
              {globalThis.location.host}/j/<b>{code}</b>
            </span>
          </div>
          <Button
            onClick={() => void copy()}
            className="h-[52px] rounded-[14px]"
            icon={copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
          >
            {copied ? t("common.copied") : t("dashboard.copyLink")}
          </Button>
          {canShare ? (
            <Button
              variant="outline"
              onClick={share}
              className="h-[52px] rounded-[14px] font-semibold"
              icon={<Share2 size={18} aria-hidden />}
            >
              {t("dashboard.share")}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
