"use client";

import { ArrowUpRight } from "lucide-react";
import BrandIcon from "@/components/ui/BrandIcon";
import type { Project } from "@/data/projects";
import { useResolvedAsset } from "@/lib/useAsset";
import { cn } from "@/lib/utils";

const MEDIA_ASPECT: Record<Project["layout"], string> = {
  wide: "aspect-[16/10]",
  tall: "aspect-[4/5]",
  cinema: "aspect-[16/9]",
};

export default function ProjectCard({ project }: { project: Project }) {
  const src = useResolvedAsset(project.image, project.placeholder);
  const usingPlaceholder = src !== project.image;
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <article className="group/card">
      <div
        className={cn(
          "relative overflow-hidden rounded-[5px] border border-line bg-surface transition-colors duration-500 group-hover/card:border-line-strong",
          MEDIA_ASPECT[project.layout]
        )}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={
            usingPlaceholder
              ? `${project.imageAlt} (placeholder preview)`
              : project.imageAlt
          }
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.035]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover/card:opacity-95"
        />

        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <span className="rounded-full bg-black/55 px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-ink backdrop-blur-md">
            {project.index}
          </span>
          {project.isSample ? (
            <span className="rounded-full border border-accent/45 bg-black/45 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent backdrop-blur-md">
              Sample
            </span>
          ) : null}
        </div>

        {project.liveUrl ? (
          <>
            <span
              aria-hidden="true"
              className="absolute right-4 bottom-4 z-10 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-[#0c0c0e] opacity-0 transition-all duration-500 group-hover/card:translate-y-0 group-hover/card:opacity-100"
            >
              View live
              <ArrowUpRight className="size-3.5" />
            </span>
            <a
              href={project.liveUrl}
              {...external}
              className="absolute inset-0 z-10"
              aria-label={`Open ${project.title} live demo in a new tab`}
            />
          </>
        ) : null}
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:mt-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
          <h3 className="font-serif text-[1.9rem] leading-none tracking-tight text-ink sm:text-[2.2rem]">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                {...external}
                className="transition-colors duration-300 hover:text-accent"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
            {project.category}
          </p>
        </div>

        <p className="max-w-[56ch] text-sm leading-relaxed text-muted sm:text-[15px]">
          {project.description}
        </p>

        <div className="mt-1 flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
          <ul className="flex flex-wrap items-center gap-1.5" aria-label="Technology stack">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink/70"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5 text-[13px] font-medium">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                {...external}
                className="link-underline text-ink transition-colors hover:text-accent"
              >
                Live demo
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                {...external}
                className="link-underline text-ink transition-colors hover:text-accent"
              >
                <BrandIcon name="github" className="size-3.5" />
                GitHub
              </a>
            ) : null}
            {!hasLinks ? (
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted/70">
                Links coming soon
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
