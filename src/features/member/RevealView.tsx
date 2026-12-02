import { Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { MemberSessionViewDto } from "@/api/generated/model";
import { Button } from "@/components/Button";
import { genitive } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Envelope } from "./Envelope";
import { useRevealLogic } from "./useRevealLogic";

interface RevealViewProps {
  readonly view: MemberSessionViewDto;
  readonly onContinue: () => void;
  readonly continuing: boolean;
}

/** The big moment: the first look at the assignment after the roll. */
export function RevealView({ view, onContinue, continuing }: RevealViewProps) {
  const { t } = useTranslation();
  const { stage, open, reset, done } = useRevealLogic(view.session.id);
  const receiver = view.assignment?.receiverName ?? "";
  const organiser = view.session.organiserName;
  return (
    <div className="flex flex-col items-center gap-2 overflow-hidden pt-2 text-center">
      <p className="m-0 text-[15px] text-muted">{view.session.name}</p>
      <h1 className="m-0 font-serif text-4xl leading-[1.05] font-semibold tracking-[-0.015em] lg:text-5xl">
        {done ? t("reveal.headlineDone") : t("reveal.headline")}
      </h1>
      <p aria-live="polite" className="m-0 max-w-[320px] text-base leading-normal text-muted">
        {done
          ? view.me.organiser
            ? t("reveal.subDoneSelf")
            : t("reveal.subDone", { name: organiser })
          : t("reveal.sub", { name: organiser })}
      </p>
      <button
        type="button"
        onClick={open}
        aria-label={stage > 0 ? t("reveal.stageOpened", { name: receiver }) : t("reveal.open")}
        className={cn(
          "relative mt-1.5 h-[390px] w-[320px] shrink-0 border-0 bg-transparent p-0 [perspective:900px]",
          stage > 0 && "cursor-default",
        )}
      >
        <Envelope stage={stage} receiverName={receiver} youGiftLabel={t("reveal.youGift")} />
      </button>
      <div className="flex w-full max-w-[340px] flex-col items-center gap-3.5 pt-1">
        {stage === 0 ? (
          <>
            <Button
              size="lg"
              className="h-[58px] w-full rounded-[18px]"
              icon={<Mail size={20} aria-hidden />}
              onClick={open}
            >
              {t("reveal.open")}
            </Button>
            <p className="m-0 text-sm text-muted">{t("reveal.openHint")}</p>
          </>
        ) : (
          <>
            <Button
              size="lg"
              loading={continuing}
              onClick={onContinue}
              className={cn(
                "h-[58px] w-full rounded-[18px] transition-opacity duration-400",
                done ? "opacity-100" : "pointer-events-none opacity-0",
              )}
            >
              {t("reveal.continue", { genitive: genitive(receiver) })}
            </Button>
            <Button variant="ghost" className="h-11 px-3.5 text-[15px] font-semibold" onClick={reset}>
              {t("reveal.closeAgain")}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
