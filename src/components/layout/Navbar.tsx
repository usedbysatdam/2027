"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import BrandIcon from "@/components/ui/BrandIcon";
import PixelStar from "@/components/ui/PixelStar";
import { navItems, profile, socials } from "@/data/profile";
import { useScrollSpy } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const SECTION_IDS = navItems.map((item) => item.href.replace("#", ""));

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      setScrolled((prev) => {
        const next = window.scrollY > 16;
        return prev === next ? prev : next;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    frame = requestAnimationFrame(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the mobile panel if the viewport grows into desktop layout.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (mql.matches) setOpen(false);
    };
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-line bg-bg/80 backdrop-blur-xl supports-[backdrop-filter]:bg-bg/70"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="shell flex h-16 items-center justify-between gap-6 md:h-[72px]">
        <a
          href="#home"
          className="group inline-flex items-baseline gap-0.5 font-serif text-[1.75rem] italic leading-none tracking-tight text-ink"
          aria-label="Satria — back to top"
        >
          {profile.wordmark}
          <span className="text-accent">.</span>
          <PixelStar className="ml-1 size-2.5 -translate-y-2 self-start text-accent transition-transform duration-500 group-hover:rotate-90" />
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = active === id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative block px-4 py-2 text-[13px] tracking-wide transition-colors duration-300",
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    )}
                  >
                    {item.label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute -bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={`mailto:${profile.email}`}
            className="hidden items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-accent hover:text-accent lg:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-line bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Mobile" className="shell flex flex-col pt-2 pb-5">
              {navItems.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-baseline justify-between border-b border-line py-4"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-accent">
                      0{i + 1}
                    </span>
                    <span className="font-serif text-[2.1rem] leading-none tracking-tight text-ink transition-colors group-hover:text-accent">
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              ))}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-5">
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline text-sm text-ink"
                  onClick={() => setOpen(false)}
                >
                  {profile.email}
                </a>
                <div className="flex items-center gap-4 text-muted">
                  {socials.slice(0, 2).map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="transition-colors hover:text-accent"
                    >
                      <BrandIcon name={social.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
