/**
 * Central asset map.
 *
 * Every image the site uses lives under `public/assets/`.
 * For files the site can show a stand-in for, both paths are listed:
 *   - `real`        the file you drop in (used automatically when it exists)
 *   - `placeholder` the clearly-marked stand-in shown while `real` is missing
 *
 * Nothing needs to be re-wired: add the real file, keep the filename, done.
 */
export const assets = {
  mascot: {
    /** Pixel cat, transparent PNG — 522 x 478. Supplied asset. */
    image: "/assets/mascot/cuking.png",
    imageWidth: 522,
    imageHeight: 478,
    /** Animated cat loop with alpha, VP9/WebM, 756 x 494, ~3.5s. Supplied asset. */
    animation: "/assets/mascot/kucing.webm",
    animationWidth: 756,
    animationHeight: 494,
  },
  lanyard: {
    /** Front of the badge. Expected: /assets/lanyard/card.png (portrait, 5:7 works best). */
    card: {
      real: "/assets/lanyard/card.png",
      placeholder: "/assets/lanyard/card.placeholder.svg",
    },
    /** Optional back of the badge. Expected: /assets/lanyard/card-back.png (defaults to card.png). */
    cardBack: {
      real: "/assets/lanyard/card-back.png",
      placeholder: "/assets/lanyard/card-back.placeholder.svg",
    },
    /** Woven strap artwork. Expected: /assets/lanyard/lanyard.png (horizontal strip, ~1024 x 192). */
    strap: {
      real: "/assets/lanyard/lanyard.png",
      placeholder: "/assets/lanyard/lanyard.placeholder.svg",
    },
  },
  profile: {
    /** Portrait for the About section. Expected: /assets/profile/profile.png (4:5 works best). */
    real: "/assets/profile/profile.png",
    placeholder: "/assets/profile/profile.placeholder.svg",
    width: 1000,
    height: 1250,
  },
} as const;
