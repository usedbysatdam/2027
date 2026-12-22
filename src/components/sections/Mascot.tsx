import Reveal from "@/components/ui/Reveal";
import SectionIntro from "@/components/ui/SectionIntro";
import Ticker from "@/components/ui/Ticker";
import { profile } from "@/data/profile";
import MascotStage from "./MascotStage";

const GHOST_WORDS = ["Chief Meow Officer", "Cuking", "Purr-fect approvals"];

export default function Mascot() {
  const { mascot } = profile;

  return (
    <section
      id="mascot"
      aria-labelledby="mascot-title"
      className="relative scroll-mt-20 overflow-hidden border-y border-line bg-[#0c0c0f]"
    >
      {/* Oversized ghost typography drifting behind the content */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-[0.06]"
      >
        <Ticker
          items={GHOST_WORDS}
          variant="plain"
          duration={64}
          itemClassName="font-serif text-[9rem] leading-none italic whitespace-nowrap text-ink sm:text-[13rem] lg:text-[15rem]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-32 size-[420px] rounded-full bg-[radial-gradient(circle,rgba(242,155,176,0.13),transparent_65%)] blur-2xl"
      />

      <div className="shell relative grid grid-cols-1 items-center gap-12 py-24 md:py-32 lg:grid-cols-12 lg:gap-x-10 lg:py-36">
        <div className="lg:col-span-6">
          <SectionIntro
            index="04"
            label="Studio mascot"
            meta="Quality assurance, feline division"
          />

          <Reveal>
            <h2
              id="mascot-title"
              className="mt-9 font-serif text-[clamp(3rem,6vw,5.4rem)] leading-[0.9] tracking-[-0.025em] text-ink"
            >
              Meet <span className="italic text-accent">{mascot.name}.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <p className="eyebrow mt-5 text-muted">
              {mascot.role} <span className="text-accent">/</span> Head of naps
            </p>
            <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-muted sm:text-base">
              {mascot.description}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ul className="mt-9 border-t border-line" aria-label="Responsibilities">
              {mascot.responsibilities.map((item, i) => (
                <li
                  key={item.label}
                  className="group flex items-baseline justify-between gap-4 border-b border-line py-3.5"
                >
                  <span className="flex items-baseline gap-3 text-[15px] text-ink/90 transition-colors duration-300 group-hover:text-accent">
                    <span className="font-mono text-[10px] tracking-[0.1em] text-accent">
                      0{i + 1}
                    </span>
                    {item.label}
                  </span>
                  <span className="text-right font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                    {item.note}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.06} y={18} className="lg:col-span-6">
          <MascotStage name={mascot.name} lines={mascot.lines} />
        </Reveal>
      </div>
    </section>
  );
}
