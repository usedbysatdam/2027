import { cn } from "@/lib/utils";

type SectionIntroProps = {
  index: string;
  label: string;
  meta?: string;
  className?: string;
};

/** Editorial section marker: (01) — ABOUT ————————— meta */
export default function SectionIntro({ index, label, meta, className }: SectionIntroProps) {
  return (
    <div className={cn("border-t border-line pt-5", className)}>
      <p className="flex items-center gap-4">
        <span className="font-mono text-[11px] tracking-[0.16em] text-accent">
          ({index})
        </span>
        <span className="eyebrow text-ink/90">{label}</span>
        <span className="h-px flex-1 bg-line" aria-hidden="true" />
        {meta ? <span className="eyebrow hidden text-muted sm:inline">{meta}</span> : null}
      </p>
    </div>
  );
}
