import { ArrowUp } from "lucide-react";
import BrandIcon from "@/components/ui/BrandIcon";
import { profile, socials } from "@/data/profile";
import CurrentYear from "./CurrentYear";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <a
            href="#home"
            className="font-serif text-2xl italic leading-none tracking-tight text-ink"
            aria-label="Satria — back to top"
          >
            {profile.wordmark}
            <span className="text-accent">.</span>
          </a>
          <span className="hidden h-4 w-px bg-line-strong sm:block" aria-hidden="true" />
          <p className="font-mono text-[11px] tracking-[0.05em] text-muted">
            © <CurrentYear /> {profile.name}. Built with care &amp; a cat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-4">
          <ul className="flex items-center gap-5">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  {...(social.icon !== "mail"
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-flex items-center gap-1.5 text-[13px] text-muted transition-colors duration-300 hover:text-accent"
                >
                  <BrandIcon name={social.icon} className="size-3.5" />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
          >
            Back to top
            <ArrowUp
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
