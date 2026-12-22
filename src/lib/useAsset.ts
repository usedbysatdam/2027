"use client";

import { useEffect, useState } from "react";

let manifestPromise: Promise<Set<string>> | null = null;

/**
 * One shared request to /api/assets, which lists the optional real files that
 * exist under `public/`. Server-side checking means a missing placeholder
 * target never produces a 404 in the browser console.
 */
function loadManifest(): Promise<Set<string>> {
  if (!manifestPromise) {
    manifestPromise = fetch("/api/assets", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { existing: [] }))
      .then((data: { existing?: string[] }) => new Set(data.existing ?? []))
      .catch(() => {
        manifestPromise = null;
        return new Set<string>();
      });
  }
  return manifestPromise;
}

/** Resolves true when a real file exists at `src`. */
function probeImage(src: string): Promise<boolean> {
  return loadManifest().then((existing) => existing.has(src));
}

/**
 * Returns true once the real asset at `src` exists and has loaded.
 * Never throws and never renders a broken image: until the probe succeeds
 * callers simply keep showing their placeholder.
 */
export function useAssetReady(src: string): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    probeImage(src).then((ok) => {
      if (active && ok) setReady(true);
    });
    return () => {
      active = false;
    };
  }, [src]);

  return ready;
}

/**
 * Drop-in asset resolution:
 * shows `placeholder` until the real file exists, then swaps to `real`.
 */
export function useResolvedAsset(real: string, placeholder: string): string {
  const ready = useAssetReady(real);
  return ready ? real : placeholder;
}
