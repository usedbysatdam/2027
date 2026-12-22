import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import PixelStar from "./PixelStar";

type TickerProps = {
  items: readonly string[];
  /** Visual separator between items. */
  variant?: "plain" | "star";
  reverse?: boolean;
  /** Seconds for one full loop. */
  duration?: number;
  className?: string;
  itemClassName?: string;
};

/**
 * CSS-only infinite marquee. Purely decorative, so it is hidden from
 * assistive tech. Stops completely under prefers-reduced-motion.
 */
export default function Ticker({
  items,
  variant = "star",
  reverse = false,
  duration = 42,
  className,
  itemClassName,
}: TickerProps) {
  const renderLoop = (copy: number) => (
    <div
      key={copy}
      className={cn("flex shrink-0 items-center", copy === 1 && "marquee-copy")}
    >
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex shrink-0 items-center">
          <span className={cn("px-6 sm:px-8", itemClassName)}>{item}</span>
          {variant === "star" ? (
            <PixelStar className="size-3 shrink-0 text-accent" />
          ) : (
            <span className="size-1 shrink-0 rounded-full bg-line-strong" aria-hidden="true" />
          )}
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={cn("marquee select-none", reverse && "marquee-reverse", className)}
      aria-hidden="true"
    >
      <div
        className="marquee-track"
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {renderLoop(0)}
        {renderLoop(1)}
      </div>
    </div>
  );
}
