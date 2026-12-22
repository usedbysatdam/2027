"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type RoleRotatorProps = {
  roles: string[];
};

/**
 * Cycles the role line in the hero. Stays static for reduced motion.
 * The next role slides in while the previous one leaves, and an invisible
 * copy of the longest role reserves the width so the layout never shifts.
 */
export default function RoleRotator({ roles }: RoleRotatorProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || roles.length < 2) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % roles.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [reduce, roles.length]);

  const role = roles[index] ?? roles[0] ?? "";
  const longest = roles.reduce((a, b) => (b.length > a.length ? b : a), "");

  return (
    <span className="relative flex h-8 items-center overflow-hidden text-[15px] text-ink sm:text-base">
      <span className="sr-only">{roles.join(", ")}</span>
      <span
        aria-hidden="true"
        className="invisible inline-flex items-center font-medium tracking-tight whitespace-nowrap"
      >
        {longest}
        <span className="ml-1.5 inline-block h-[1.05em] w-[2px]" />
      </span>
      <AnimatePresence initial={false}>
        <motion.span
          key={role}
          aria-hidden="true"
          initial={{ y: "115%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-115%", opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-y-0 left-0 inline-flex items-center font-medium tracking-tight whitespace-nowrap"
        >
          {role}
          <span className="ml-1.5 inline-block h-[1.05em] w-[2px] translate-y-[1px] animate-caret bg-accent" />
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
