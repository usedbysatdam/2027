import { ArrowUpRight } from "lucide-react";
import BrandIcon from "@/components/ui/BrandIcon";
import Reveal from "@/components/ui/Reveal";
import SectionIntro from "@/components/ui/SectionIntro";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import PixelStarScene from "@/components/three/PixelStarScene";
import { profile, socials } from "@/data/profile";

export default function Contact() {
  const { contact } = profile;

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative scroll-mt-20 overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[8%] -right-[12%] size-[580px] rounded-full bg-[radial-gradient(circle,rgba(242,155,176,0.14),transparent_65%)] blur-2xl" />
      </div>

      <div className="shell py-24 md:py-32 lg:py-40">
        <SectionIntro index="05" label="Contact" meta="Open inbox, good conversations" />

        <div className="mt-12 grid grid-cols-1 gap-14 md:mt-16 lg:grid-cols-12 lg:gap-x-10">
          {/* Invitation */}
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <h2
                id="contact-title"
                className="font-serif text-[clamp(2.9rem,6.3vw,5.8rem)] leading-[0.92] tracking-[-0.025em] text-ink"
              >
                {contact.heading[0]}
                <br />
                <span className="italic text-accent">{contact.heading[1]}</span>
              </h2>
            </Reveal>

            <Reveal delay={0.05}>
              <p className="mt-7 max-w-[48ch] text-[15px] leading-relaxed text-muted sm:text-base">
                {contact.body}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-10">
              <p className="eyebrow text-muted">Email me at</p>
              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex max-w-full items-center gap-2 font-serif text-[clamp(1.55rem,3.5vw,2.85rem)] leading-none tracking-tight break-all text-ink transition-colors duration-300 hover:text-accent"
                >
                  {profile.email}
                  <ArrowUpRight
                    className="size-6 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-7"
                    aria-hidden="true"
                  />
                </a>
                <CopyEmailButton email={profile.email} />
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2.5 rounded-[3px] bg-ink px-6 py-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0c0c0e] transition-colors duration-300 hover:bg-accent"
                >
                  Say hello
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  No forms — just email.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Socials + R3F accent */}
          <div className="min-w-0 lg:col-span-5">
            <Reveal delay={0.06}>
              <p className="eyebrow text-muted">Elsewhere</p>
              <ul className="mt-4 border-t border-line">
                {socials.map((social) => (
                  <li key={social.label} className="border-b border-line">
                    <a
                      href={social.href}
                      {...(social.icon !== "mail"
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span className="flex min-w-0 items-center gap-3.5">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-ink/80 transition-colors duration-300 group-hover:border-accent/60 group-hover:text-accent">
                          <BrandIcon name={social.icon} className="size-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[15px] font-medium text-ink transition-colors duration-300 group-hover:text-accent">
                            {social.label}
                          </span>
                          <span className="block truncate font-mono text-[11px] text-muted">
                            {social.handle}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Desktop-only WebGL accent — hidden on small screens to keep mobile light */}
            <Reveal delay={0.1} className="mt-4 hidden lg:block">
              <div className="relative h-[290px] w-full">
                <PixelStarScene />
                <p className="pointer-events-none absolute bottom-0 left-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted/80">
                  fig. 02 — pixels in orbit
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
