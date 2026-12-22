import { ArrowDown, ArrowUpRight } from "lucide-react";
import LanyardWrapper from "@/components/three/LanyardWrapper";
import OrbitBadge from "@/components/ui/OrbitBadge";
import PixelStar from "@/components/ui/PixelStar";
import Ticker from "@/components/ui/Ticker";
import { assets } from "@/data/assets";
import { profile, tickerItems } from "@/data/profile";
import RoleRotator from "./RoleRotator";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-16 md:pt-[72px]"
    >
      {/* Ambient backdrop — cheap CSS only */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-70 [mask-image:radial-gradient(ellipse_78%_62%_at_50%_35%,black,transparent)]" />
        <div className="absolute -right-[22%] top-[0%] size-[640px] rounded-full bg-[radial-gradient(circle,rgba(242,155,176,0.17),transparent_62%)] blur-2xl" />
        <div className="absolute -left-[12%] bottom-[4%] size-[460px] rounded-full bg-[radial-gradient(circle,rgba(242,238,230,0.055),transparent_66%)]" />
      </div>

      <div className="shell grid grid-cols-1 lg:min-h-[calc(100svh-72px)] lg:grid-cols-12 lg:gap-x-8">
        {/* Copy */}
        <div className="relative z-10 flex flex-col justify-center pt-10 pb-2 sm:pt-14 lg:col-span-7 lg:py-20 xl:pr-8">
          <div className="animate-hero-fade" style={{ animationDelay: "0.35s" }}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.025] py-1.5 pr-4 pl-3">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-success" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/85">
                {profile.availability.label}
              </span>
            </span>
          </div>

          <h1
            id="hero-title"
            className="mt-7 font-serif leading-[0.86] tracking-[-0.035em] text-ink sm:mt-9"
          >
            <span className="block overflow-hidden pb-[0.08em]">
              <span
                className="animate-hero-rise block text-[clamp(2.5rem,5.2vw,4.4rem)] leading-none"
                style={{ animationDelay: "0.28s" }}
              >
                {profile.greeting.lead}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.1em]">
              <span
                className="animate-hero-rise flex items-baseline text-[clamp(5.1rem,12.6vw,11rem)] leading-[0.8] italic"
                style={{ animationDelay: "0.4s" }}
              >
                {profile.greeting.name}
                <span className="not-italic text-accent">.</span>
              </span>
            </span>
          </h1>

          <div
            className="mt-5 flex animate-hero-fade items-center gap-3 sm:mt-6"
            style={{ animationDelay: "0.68s" }}
          >
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            <RoleRotator roles={[...profile.roles]} />
          </div>

          <p
            className="mt-6 max-w-[47ch] animate-hero-fade text-[15px] leading-relaxed text-muted sm:text-[17px]"
            style={{ animationDelay: "0.76s" }}
          >
            {profile.intro}
          </p>

          <div
            className="mt-8 flex animate-hero-fade flex-wrap items-center gap-x-7 gap-y-5 sm:mt-10"
            style={{ animationDelay: "0.86s" }}
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-[3px] bg-ink px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0c0c0e] transition-colors duration-300 hover:bg-accent"
            >
              View Projects
              <ArrowDown
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="link-underline group text-[15px] font-medium text-ink"
            >
              Get in Touch
              <ArrowUpRight
                className="size-4 text-accent transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Interactive badge */}
        <div className="relative lg:col-span-5">
          <div className="relative mx-auto h-[480px] w-full max-w-[560px] sm:h-[570px] lg:h-full lg:max-w-none lg:min-h-[640px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(242,155,176,0.3),rgba(242,155,176,0.07)_55%,transparent_73%)] sm:size-[450px] lg:left-[52%] lg:size-[520px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.07] sm:size-[410px] lg:left-[52%] lg:size-[480px]"
            />

            <div className="absolute inset-0 z-10">
              <LanyardWrapper />
            </div>

            <OrbitBadge className="absolute top-5 left-0 z-20 sm:top-8 sm:left-2 lg:top-14 lg:left-0" />

            <div className="pointer-events-none absolute bottom-3 left-1 z-20 w-[92px] sm:bottom-7 sm:left-5 sm:w-[118px] lg:bottom-8 lg:left-1 lg:w-[124px]">
              <div className="animate-float-soft">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assets.mascot.image}
                  alt="Cuking, a pixel-art tuxedo cat and the studio mascot"
                  width={assets.mascot.imageWidth}
                  height={assets.mascot.imageHeight}
                  className="h-auto w-full drop-shadow-[0_18px_22px_rgba(0,0,0,0.55)]"
                />
              </div>
              <p className="mt-1.5 hidden text-center font-serif text-sm text-muted italic sm:block">
                Cuking, CMO
              </p>
            </div>

            <PixelStar className="absolute top-10 right-3 z-20 size-4 animate-soft-pulse text-accent sm:top-14 sm:right-8 sm:size-5" />
            <PixelStar className="absolute top-24 right-9 z-20 size-2.5 text-ink/40 sm:top-32 sm:right-20" />
          </div>
        </div>
      </div>

      {/* Editorial ticker between hero and about */}
      <div className="relative mt-4 border-y border-line bg-bg/60 py-4 lg:mt-0">
        <Ticker
          items={tickerItems}
          duration={48}
          itemClassName="font-serif text-xl italic text-ink/70 sm:text-2xl"
        />
      </div>
    </section>
  );
}
