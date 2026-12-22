import { cn } from "@/lib/utils";

/** Four-point pixel sparkle — the site's tiny repeating motif. */
export default function PixelStar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-18 -18 36 36"
      className={cn("size-4", className)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M0 -16 L4.5 -4.5 L16 0 L4.5 4.5 L0 16 L-4.5 4.5 L-16 0 L-4.5 -4.5 Z"
      />
    </svg>
  );
}
