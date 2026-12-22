import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SectionIntro from "@/components/ui/SectionIntro";
import { profile } from "@/data/profile";
import { projects, type ProjectLayout } from "@/data/projects";
import { cn } from "@/lib/utils";
import ProjectCard from "./ProjectCard";

/**
 * Editorial grid treatments. Kept as full static class strings so Tailwind
 * can see them. Add new layouts here and reference them from projects.ts.
 */
const LAYOUTS: Record<ProjectLayout, string> = {
  wide: "md:col-span-7",
  tall: "md:col-span-5 md:mt-24",
  cinema: "md:col-span-9 md:col-start-2 md:-mt-8 lg:col-span-8 lg:col-start-3",
};

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative scroll-mt-20 py-24 md:py-32 lg:py-40"
    >
      <div className="shell">
        <SectionIntro index="03" label="Selected work" meta={`${projects.length} featured slots`} />

        <div className="mt-10 flex flex-col gap-7 md:mt-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <Reveal>
            <h2
              id="projects-title"
              className="font-serif text-[clamp(2.8rem,6.2vw,5.8rem)] leading-[0.9] tracking-[-0.025em] text-ink"
            >
              Featured <span className="italic text-accent">projects</span>
            </h2>
          </Reveal>

          <Reveal delay={0.06} className="max-w-[38ch] lg:pb-1.5">
            <p className="text-[15px] leading-relaxed text-muted">
              A few builds worth showing off — interfaces, experiments and things
              that started with &ldquo;what if&rdquo;. Each card is data-driven from
              one file.
            </p>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline group mt-4 text-sm font-medium text-ink"
            >
              More on GitHub
              <ArrowUpRight
                className="size-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-16 md:mt-16 md:grid-cols-12 md:gap-y-20 lg:gap-x-8">
          {projects.map((project) => (
            <Reveal
              key={project.id}
              className={cn("min-w-0", LAYOUTS[project.layout])}
              y={26}
            >
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
