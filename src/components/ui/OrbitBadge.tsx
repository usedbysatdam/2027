import { cn } from "@/lib/utils";
import PixelStar from "./PixelStar";

type OrbitBadgeProps = {
  text?: string;
  className?: string;
};

/** Rotating circular type sticker. Pauses under reduced motion. */
export default function OrbitBadge({
  text = "DRAG · TOSS · CLICK TO FLIP · ",
  className,
}: OrbitBadgeProps) {
  return (
    <div
      className={cn(
        "pointer-events-none relative grid size-24 place-items-center sm:size-28",
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="absolute inset-0 size-full animate-spin-slow">
        <defs>
          <path
            id="orbit-badge-path"
            d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          />
        </defs>
        <text
          className="fill-ink/75 font-mono"
          style={{ fontSize: "9.6px", letterSpacing: "1.95px" }}
        >
          <textPath href="#orbit-badge-path">{text}</textPath>
        </text>
      </svg>
      <span className="grid size-9 place-items-center rounded-full border border-line bg-bg/70 backdrop-blur-sm">
        <PixelStar className="size-4 text-accent" />
      </span>
    </div>
  );
}
