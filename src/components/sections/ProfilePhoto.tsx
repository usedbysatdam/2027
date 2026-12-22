"use client";

import { assets } from "@/data/assets";
import { useResolvedAsset } from "@/lib/useAsset";

/**
 * About portrait. Shows the marked placeholder until
 * `public/assets/profile/profile.png` exists, then swaps automatically.
 */
export default function ProfilePhoto() {
  const src = useResolvedAsset(assets.profile.real, assets.profile.placeholder);
  const isReal = src === assets.profile.real;

  return (
    <div className="relative overflow-hidden rounded-[5px] border border-line bg-surface p-2.5 shadow-[0_34px_70px_-34px_rgba(0,0,0,0.85)]">
      <div className="overflow-hidden rounded-[2px] bg-surface-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={
            isReal
              ? "Portrait of Satria"
              : "Placeholder portrait — add public/assets/profile/profile.png"
          }
          width={assets.profile.width}
          height={assets.profile.height}
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full object-cover"
        />
      </div>
    </div>
  );
}
