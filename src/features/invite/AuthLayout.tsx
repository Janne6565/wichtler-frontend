import type { ReactNode } from "react";
import { KnitBand } from "@/components/Knit";
import { Logo } from "@/components/Logo";

interface AuthLayoutProps {
  /** The invitation card. Shown on the knitted side panel from lg up; pages show it inline below. */
  readonly aside?: ReactNode;
  readonly headerRight?: ReactNode;
  readonly footer?: ReactNode;
  readonly children: ReactNode;
}

/**
 * Phone: a single column between two knit bands. Desktop: the design's split, the invitation on
 * a knitted panel to the left and the form on the right.
 */
export function AuthLayout({ aside, headerRight, footer, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {aside ? (
        <aside className="knit-lg hidden min-w-0 flex-1 flex-col px-10 pt-8 pb-10 lg:flex">
          <Logo large />
          <div className="flex grow items-center justify-center py-10">
            <div className="w-full max-w-[480px]">{aside}</div>
          </div>
        </aside>
      ) : null}
      <main className="flex min-w-0 flex-1 flex-col">
        <KnitBand className={aside ? "lg:hidden" : undefined} />
        <div
          className={
            aside
              ? "flex items-center justify-between px-[22px] pt-[18px] pb-1.5 lg:hidden"
              : "flex items-center justify-between px-[22px] pt-[18px] pb-1.5"
          }
        >
          <Logo />
          {headerRight}
        </div>
        <div className="flex grow justify-center px-[22px] pt-3.5 lg:items-center lg:px-10 lg:py-14">
          <div className="flex w-full max-w-[420px] flex-col gap-[22px]">{children}</div>
        </div>
        {footer ? (
          <div className="flex justify-center px-[22px] pt-6 pb-[30px]">{footer}</div>
        ) : (
          <div className="h-7" />
        )}
        <KnitBand className="h-3.5 opacity-70" />
      </main>
    </div>
  );
}
