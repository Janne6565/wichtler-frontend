import { FlameMark } from "@/components/Logo";
import { cn } from "@/lib/utils";
import type { RevealStage } from "./useRevealLogic";

const SPARKS = [
  { x: 14, y: 70, s: 22, d: 0 },
  { x: 286, y: 52, s: 18, d: 300 },
  { x: 300, y: 214, s: 14, d: 600 },
  { x: 0, y: 206, s: 14, d: 900 },
  { x: 150, y: 14, s: 16, d: 450 },
];

interface EnvelopeProps {
  readonly stage: RevealStage;
  readonly receiverName: string;
  readonly youGiftLabel: string;
}

/** The envelope stage, drawn in CSS exactly as in the design. 320 x 390. */
export function Envelope({ stage, receiverName, youGiftLabel }: EnvelopeProps) {
  const cardTransform =
    stage >= 3
      ? "translateY(-78px) rotate(-2.5deg) scale(1.07)"
      : stage === 2
        ? "translateY(-176px)"
        : "translateY(0)";
  return (
    <div className={cn("absolute inset-0", stage === 0 && "animate-bob")}>
      <div className="absolute top-[180px] left-2.5 h-[190px] w-[300px] rounded-xl bg-env2 shadow-card" />
      <div
        className="absolute top-[192px] left-[25px] h-[168px] w-[270px] overflow-hidden rounded-[14px] border border-line bg-surface text-center shadow-[0_18px_40px_-18px_rgba(42,31,26,.55)] transition-transform duration-700 ease-[cubic-bezier(.2,.9,.25,1.15)]"
        style={{ zIndex: stage >= 3 ? 7 : 2, transform: cardTransform }}
      >
        <div className="knit h-3" />
        <div className="flex flex-col items-center gap-0.5 px-4 pt-4">
          <span className="text-xs font-bold tracking-[0.12em] text-muted uppercase">{youGiftLabel}</span>
          <span className="max-w-full truncate font-serif text-[60px] leading-[1.05] font-semibold tracking-[-0.02em] text-accent italic">
            {stage > 0 ? receiverName : ""}
          </span>
        </div>
      </div>
      <div
        className="absolute top-[180px] left-2.5 z-[4] h-[190px] w-[300px] rounded-xl bg-env"
        style={{ clipPath: "polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)" }}
      />
      <div
        className="absolute top-[180px] left-2.5 h-[118px] w-[300px] rounded-t-xl bg-flap transition-transform duration-[600ms] ease-[cubic-bezier(.4,.1,.3,1)]"
        style={{
          clipPath: "polygon(0 0, 100% 0, 50% 100%)",
          transformOrigin: "50% 0",
          transform: `rotateX(${stage >= 1 ? 180 : 0}deg)`,
          zIndex: stage >= 1 ? 1 : 5,
        }}
      />
      <div
        className="absolute top-[264px] left-[133px] z-[6] flex size-[54px] items-center justify-center rounded-full bg-accent text-on-accent shadow-[0_4px_10px_-2px_rgba(80,30,10,.45),inset_0_0_0_4px_rgba(255,255,255,.14)] transition-[opacity,transform] duration-300"
        style={{ opacity: stage >= 1 ? 0 : 1, transform: `scale(${stage >= 1 ? 0.6 : 1})` }}
      >
        <FlameMark size={24} />
      </div>
      {/* Visibility on the wrapper: the twinkle keyframes animate opacity and would override it. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[8] transition-opacity duration-500"
        style={{ opacity: stage >= 3 ? 1 : 0 }}
      >
        {SPARKS.map((spark) => (
          <svg
            key={`${spark.x}-${spark.y}`}
            width={spark.s}
            height={spark.s}
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="animate-twinkle absolute"
            style={{ left: spark.x, top: spark.y, animationDelay: `${spark.d}ms` }}
          >
            <path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" fill="var(--glow)" />
          </svg>
        ))}
      </div>
    </div>
  );
}
