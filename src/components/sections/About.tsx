import Reveal from "@/components/ui/Reveal";
import SectionIntro from "@/components/ui/SectionIntro";
import PixelStar from "@/components/ui/PixelStar";
import { profile } from "@/data/profile";
import ProfilePhoto from "./ProfilePhoto";

export default function About() {
  const { about } = profile;

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative scroll-mt-20 py-24 md:py-32 lg:py-40"
    >
      <div className="shell">
        <SectionIntro index="01" label="About" meta="The human behind the pixels" />

        <div className="mt-12 grid grid-cols-1 gap-14 md:mt-16 lg:grid-cols-12 lg:gap-x-10">
          {/* Portrait column */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-[410px] lg:sticky lg:top-28 lg:mx-0">
              <div className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -top-3.5 left-10 z-10 h-6 w-24 -rotate-3 bg-accent/85 [clip-path:polygon(0_0,100%_0,96%_50%,100%_100%,0_100%,4%_50%)]"
                />
                <ProfilePhoto />
                <div
                  aria-hidden="true"
                  className="absolute -right-4 -bottom-6 grid size-16 place-items-center rounded-full border border-line bg-bg shadow-[0_18px_40px_-14px_rgba(0,0,0,0.8)] sm:-right-5 sm:size-20"
                >
                  <PixelStar className="size-6 animate-spin-slow text-accent" />
                </div>
              </div>

              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                fig. 01 — {profile.name}, allegedly.
              </p>

              <dl className="mt-6 border-t border-line">
                {about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-3"
                  >
                    <dt className="eyebrow text-muted">{fact.label}</dt>
                    <dd className="text-right text-sm text-ink/90">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Copy column */}
          <div className="lg:col-span-6 lg:col-start-7">
            <Reveal>
              <h2
                id="about-title"
                className="font-serif text-[clamp(2.7rem,5.2vw,4.5rem)] leading-[0.93] tracking-[-0.02em] text-ink"
              >
                {about.heading[0]}
                <br />
                <span className="italic text-accent">{about.heading[1]}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mt-7 max-w-[50ch] text-lg leading-relaxed text-ink/90 sm:text-xl">
                {about.lead}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-muted sm:text-base">
                {about.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)} className="max-w-[58ch]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.04} className="mt-11">
              <p className="eyebrow text-muted">What I do</p>
              <ul className="mt-4 border-t border-line">
                {about.focus.map((item, i) => (
                  <li
                    key={item.title}
                    className="group grid grid-cols-[auto_1fr] gap-x-5 border-b border-line py-4 sm:grid-cols-[auto_13.5rem_1fr] sm:items-baseline"
                  >
                    <span className="font-mono text-[11px] tracking-[0.1em] text-accent">
                      0{i + 1}
                    </span>
                    <h3 className="font-serif text-2xl leading-tight tracking-tight text-ink transition-colors duration-300 group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="col-start-2 mt-1.5 max-w-[36ch] text-sm leading-relaxed text-muted sm:col-start-3 sm:mt-0">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.04} className="mt-8 flex items-start gap-3">
              <PixelStar className="mt-1.5 size-3 shrink-0 text-accent" />
              <p className="max-w-[52ch] text-sm leading-relaxed text-muted">
                <span className="text-ink/85">Away from the keyboard — </span>
                {about.awayFromKeyboard}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
