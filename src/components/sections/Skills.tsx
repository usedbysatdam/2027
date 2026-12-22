import {
  Atom,
  Binary,
  Box,
  Boxes,
  Braces,
  Code,
  Database,
  Gem,
  GitBranch,
  Hexagon,
  Layers,
  LayoutGrid,
  MoveVertical,
  Notebook,
  PenTool,
  Rocket,
  Route,
  Server,
  Shell,
  Sparkles,
  Spline,
  Terminal,
  Timer,
  Triangle,
  Webhook,
  Wind,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionIntro from "@/components/ui/SectionIntro";
import PixelStar from "@/components/ui/PixelStar";
import { stackGroups } from "@/data/stack";

const groupIcons: Record<string, LucideIcon> = {
  layout: LayoutGrid,
  server: Server,
  sparkles: Sparkles,
  terminal: Terminal,
};

const techIcons: Record<string, LucideIcon> = {
  braces: Braces,
  atom: Atom,
  layers: Layers,
  wind: Wind,
  spline: Spline,
  moveVertical: MoveVertical,
  hexagon: Hexagon,
  route: Route,
  database: Database,
  triangle: Triangle,
  webhook: Webhook,
  zap: Zap,
  box: Box,
  boxes: Boxes,
  gem: Gem,
  binary: Binary,
  timer: Timer,
  shell: Shell,
  gitBranch: GitBranch,
  workflow: Workflow,
  code: Code,
  penTool: PenTool,
  rocket: Rocket,
  notebook: Notebook,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative scroll-mt-20 border-y border-line bg-surface/50"
    >
      <div className="shell py-24 md:py-32">
        <SectionIntro index="02" label="Toolkit" meta="What I build with" />

        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <h2
              id="skills-title"
              className="font-serif text-[clamp(2.7rem,5.2vw,4.5rem)] leading-[0.93] tracking-[-0.02em] text-ink"
            >
              Tools I reach for<span className="text-accent">.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-5">
            <p className="max-w-[42ch] text-[15px] leading-relaxed text-muted lg:ml-auto">
              A working toolkit, not a scoreboard — four corners of the craft I keep
              coming back to. No progress bars, promise.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[5px] border border-line bg-line sm:mt-16 md:grid-cols-2">
          {stackGroups.map((group, gi) => {
            const GroupIcon = groupIcons[group.icon] ?? Sparkles;

            return (
              <Reveal
                key={group.id}
                delay={gi * 0.05}
                y={18}
                className="group relative bg-bg p-7 transition-colors duration-500 hover:bg-surface-2 sm:p-9 lg:p-10"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-[4px] border border-line-strong bg-white/[0.02] text-ink transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
                      <GroupIcon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                        {group.code} / 0{gi + 1}
                      </p>
                      <h3 className="mt-1 font-serif text-[1.65rem] leading-none tracking-tight text-ink sm:text-[1.85rem]">
                        {group.title}
                      </h3>
                    </div>
                  </div>
                  <PixelStar className="mt-1 size-3.5 shrink-0 text-line-strong transition-colors duration-300 group-hover:text-accent" />
                </div>

                <p className="mt-5 max-w-[42ch] text-sm leading-relaxed text-muted">
                  {group.blurb}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${group.title} tools`}>
                  {group.items.map((item) => {
                    const Icon = techIcons[item.icon] ?? Sparkles;

                    return (
                      <li key={item.name}>
                        <span className="group/chip inline-flex cursor-default items-center gap-2 rounded-full border border-line bg-white/[0.015] px-3.5 py-1.5 text-[13px] text-ink/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:bg-accent/[0.06] hover:text-ink">
                          <Icon
                            className="size-3.5 text-muted transition-colors duration-300 group-hover/chip:text-accent"
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                          {item.name}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
