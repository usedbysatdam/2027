"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { assets } from "@/data/assets";
import { supportsWebGL, useMediaQuery } from "@/lib/hooks";
import { useAssetReady } from "@/lib/useAsset";

/**
 * React Bits Lanyard, installed with:
 *   npx shadcn@latest add @react-bits/Lanyard-TS-TW
 * The original component (src/components/Lanyard.tsx) is kept untouched.
 * This wrapper only handles: dynamic loading (no SSR), asset resolution,
 * responsive props, loading skeleton and a no-WebGL fallback.
 */
const Lanyard = dynamic(() => import("@/components/Lanyard"), {
  ssr: false,
  loading: () => <LanyardSkeleton />,
});

type Support = "checking" | "ready" | "unavailable";

function LanyardSkeleton() {
  return (
    <div
      className="pointer-events-none absolute inset-0 flex flex-col items-center pt-2"
      aria-hidden="true"
    >
      <div className="h-[12%] w-[14px] rounded-b-[3px] bg-gradient-to-b from-transparent via-[#1b1b20] to-[#1b1b20] shadow-[inset_0_0_0_1px_rgba(242,238,230,0.1)]" />
      <div className="mt-1 w-[56%] max-w-[268px] origin-top animate-skeleton-sway">
        <div className="relative">
          <span className="absolute -top-2 left-1/2 h-4 w-16 -translate-x-1/2 rounded-full border border-line-strong bg-[#1c1c21]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={assets.lanyard.card.placeholder}
            alt=""
            width={1024}
            height={1440}
            className="aspect-[5/7] w-full rounded-[18px] object-cover opacity-80 shadow-[0_36px_70px_-24px_rgba(0,0,0,0.9)]"
          />
        </div>
      </div>
      <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
        Hanging the badge…
      </p>
    </div>
  );
}

export default function LanyardWrapper() {
  const [support, setSupport] = useState<Support>("checking");
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const prefersReducedMotion = useReducedMotion();

  const hasCard = useAssetReady(assets.lanyard.card.real);
  const hasBack = useAssetReady(assets.lanyard.cardBack.real);
  const hasStrap = useAssetReady(assets.lanyard.strap.real);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      setSupport(supportsWebGL() ? "ready" : "unavailable");
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const frontImage = hasCard
    ? assets.lanyard.card.real
    : assets.lanyard.card.placeholder;
  // When the real front exists but no back file was supplied, leave
  // `backImage` undefined so the component reuses the front artwork.
  const backImage = hasBack
    ? assets.lanyard.cardBack.real
    : hasCard
      ? undefined
      : assets.lanyard.cardBack.placeholder;
  const strapImage = hasStrap
    ? assets.lanyard.strap.real
    : assets.lanyard.strap.placeholder;

  if (support === "unavailable") {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={frontImage}
          alt="Satria's digital badge"
          width={1024}
          height={1440}
          className="w-[54%] max-w-[250px] rotate-[3deg] rounded-[18px] shadow-[0_36px_70px_-24px_rgba(0,0,0,0.9)]"
        />
        <p className="mt-5 max-w-[28ch] text-center font-mono text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted">
          Static badge — interactive 3D needs WebGL
        </p>
      </div>
    );
  }

  if (support === "checking") return <LanyardSkeleton />;

  return (
    <div className="h-full w-full animate-hero-fade" style={{ animationDelay: "0.2s" }}>
      <Lanyard
        frontImage={frontImage}
        backImage={backImage}
        strapImage={strapImage}
        imageFit="cover"
        cardColor="#EFE9DD"
        orientation="portrait"
        finish="glossy"
        cornerRadius={0.32}
        size={isDesktop ? 0.6 : 0.58}
        anchor="center"
        strapLength={isDesktop ? 0.4 : 0.44}
        strapColor="#151518"
        strapWidth={0.7}
        metal="silver"
        gravity={1}
        damping={0.55}
        elasticity={0.55}
        breeze={prefersReducedMotion ? 0 : 0.28}
        interactive
        intro
        className="h-full w-full"
      />
    </div>
  );
}
