"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import PixelStar from "@/components/ui/PixelStar";

type Phase = "pending" | "leaving" | "gone";
const STORAGE_KEY = "satt-intro-seen";

/**
 * Short opening curtain. Plays once per browser session; returning visitors
 * and reduced-motion visitors skip it without any exit animation.
 */
export default function IntroLoader() {
  const [phase, setPhase] = useState<Phase>("pending");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }

    if (reduce || seen) {
      // Drop the curtain on the next frame without animating it away.
      const raf = requestAnimationFrame(() => setPhase("gone"));
      return () => cancelAnimationFrame(raf);
    }

    const timer = window.setTimeout(() => setPhase("leaving"), 560);
    return () => window.clearTimeout(timer);
  }, []);

  if (phase === "gone") return null;

  return (
    <motion.div
      key="intro"
      className="intro-loader fixed inset-0 z-[120] flex flex-col items-center justify-center bg-bg"
      aria-hidden="true"
      initial={false}
      animate={{ y: phase === "leaving" ? "-100%" : "0%" }}
      transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => {
        if (phase !== "leaving") return;
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* private mode — ignore */
        }
        setPhase("gone");
      }}
    >
      <div className="flex items-center gap-3">
        <PixelStar className="size-4 text-accent" />
        <span className="eyebrow text-muted">satt — portfolio</span>
        <PixelStar className="size-4 text-accent" />
      </div>
      <p className="mt-5 font-serif text-6xl italic leading-none tracking-tight sm:text-7xl">
        Satria<span className="text-accent">.</span>
      </p>
      <p className="mt-5 text-center font-mono text-[11px] whitespace-nowrap uppercase tracking-[0.2em] text-muted">
        Waking up the pixel cat
      </p>
      <div className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-white/[0.04]">
        <div
          className="h-full w-full origin-left bg-accent"
          style={{ animation: "loader-bar 0.7s cubic-bezier(0.22, 1, 0.36, 1) both" }}
        />
      </div>
    </motion.div>
  );
}
