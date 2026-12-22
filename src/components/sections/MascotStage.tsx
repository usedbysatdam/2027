"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import PixelStar from "@/components/ui/PixelStar";
import { assets } from "@/data/assets";
import { cn } from "@/lib/utils";

type Heart = {
  id: number;
  left: number;
  top: number;
  dx: number;
  dy: number;
  rot: number;
  scale: number;
  color: string;
};

const HEART_COLORS = ["#f29bb0", "#f2eee6", "#ffc4d2"];
/**
 * Safari can play VP9 WebM but ignores VP9 alpha, which would paint an
 * opaque rectangle behind the cat. Those browsers get the PNG + jiggle.
 */
const SAFARI_LIKE = /^((?!chrome|chromium|android|crios|fxios|edg|opr).)*safari/i;

type MascotStageProps = {
  name: string;
  lines: readonly string[];
};

/**
 * Cuking's stage.
 * - Idle: original PNG with a slow float (CSS).
 * - Click / tap: speech bubble, pixel stars, jiggle, and the supplied
 *   alpha WebM animation (kucing.webm) plays once where supported.
 * - prefers-reduced-motion: no hearts, no jiggle, no floating.
 */
export default function MascotStage({ name, lines }: MascotStageProps) {
  const reduce = useReducedMotion();
  const [pets, setPets] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [bubbleVisible, setBubbleVisible] = useState(false);
  const [hearts, setHearts] = useState<Heart[]>([]);
  const [jiggle, setJiggle] = useState(0);
  const [videoActive, setVideoActive] = useState(false);
  const [videoLive, setVideoLive] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const bubbleTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (bubbleTimer.current) window.clearTimeout(bubbleTimer.current);
    };
  }, []);

  const pet = useCallback(() => {
    setPets((count) => count + 1);
    setLineIndex((index) => (index + 1) % lines.length);
    setBubbleVisible(true);

    if (!reduce) {
      setJiggle((value) => value + 1);

      const stamp = Date.now();
      const fresh: Heart[] = Array.from({ length: 6 }, (_, i) => ({
        id: stamp + i,
        left: 30 + Math.random() * 40,
        top: 18 + Math.random() * 16,
        dx: (Math.random() - 0.5) * 150,
        dy: -70 - Math.random() * 80,
        rot: (Math.random() - 0.5) * 80,
        scale: 0.7 + Math.random() * 0.8,
        color: HEART_COLORS[i % HEART_COLORS.length],
      }));
      setHearts((current) => [...current.slice(-12), ...fresh]);
      window.setTimeout(() => {
        setHearts((current) => current.filter((h) => !fresh.some((f) => f.id === h.id)));
      }, 1000);
    }

    const video = videoRef.current;
    const canPlayWebm =
      video &&
      !videoFailed &&
      !SAFARI_LIKE.test(navigator.userAgent) &&
      video.canPlayType('video/webm; codecs="vp9"') !== "";

    if (video && canPlayWebm) {
      setVideoActive(true);
      try {
        // `preload="none"` keeps the 380 KB clip off first load; load() then
        // restarts it cleanly on every pet (including replays after "ended").
        video.load();
        const started = video.play();
        if (started) {
          started.catch(() => {
            setVideoActive(false);
          });
        }
      } catch {
        setVideoActive(false);
      }
    }

    if (bubbleTimer.current) window.clearTimeout(bubbleTimer.current);
    bubbleTimer.current = window.setTimeout(() => setBubbleVisible(false), 3600);
  }, [lines.length, reduce, videoFailed]);

  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <div className="relative aspect-[756/494] w-full select-none">
        {/* Stage backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[76%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(242,155,176,0.36),rgba(242,155,176,0.08)_55%,transparent_73%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 size-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.08]"
        />
        <PixelStar className="absolute top-[13%] left-[7%] size-4 text-ink/35" />
        <PixelStar className="absolute right-[9%] bottom-[19%] size-3 text-accent/80" />

        {/* Desk line + contact shadow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[6%] bottom-[7%] h-px bg-line-strong"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[4%] left-1/2 h-5 w-[52%] -translate-x-1/2 rounded-full bg-black/60 blur-xl"
        />

        {/* Speech bubble */}
        <AnimatePresence mode="wait">
          {bubbleVisible ? (
            <motion.div
              key={lineIndex}
              role="status"
              aria-live="polite"
              initial={reduce ? false : { opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-0 right-[2%] z-30 max-w-[250px] rounded-2xl rounded-br-[5px] border border-ink/10 bg-ink px-4 py-2.5 text-right font-serif text-[1.3rem] leading-tight text-[#111113] italic shadow-[0_20px_44px_-16px_rgba(0,0,0,0.65)] sm:text-[1.5rem]"
            >
              {lines[lineIndex]}
              <span
                aria-hidden="true"
                className="absolute -bottom-1.5 right-6 size-3 rotate-45 bg-ink"
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Pixel hearts */}
        {hearts.map((heart) => (
          <span
            key={heart.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-20"
            style={
              {
                left: `${heart.left}%`,
                top: `${heart.top}%`,
                color: heart.color,
                "--hx": `${heart.dx}px`,
                "--hy": `${heart.dy}px`,
                "--hr": `${heart.rot}deg`,
                "--hs": heart.scale,
                animation: "heart-pop 0.95s cubic-bezier(0.16, 1, 0.3, 1) forwards",
              } as CSSProperties
            }
          >
            <PixelStar className="size-3.5" />
          </span>
        ))}

        {/* The cat itself */}
        <button
          type="button"
          onClick={pet}
          aria-label={`Pet ${name}, the studio cat`}
          className="group absolute inset-x-[7%] top-[6%] bottom-[8%] z-10 cursor-pointer rounded-2xl focus-visible:outline-offset-4"
        >
          <span className="absolute inset-0 block">
            <span
              key={jiggle}
              className={cn(
                "absolute inset-0 block origin-bottom",
                jiggle > 0 && !reduce && "animate-jiggle"
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assets.mascot.image}
                alt={`${name}, a pixel-art tuxedo cat with pink ears, sitting and looking at you`}
                width={assets.mascot.imageWidth}
                height={assets.mascot.imageHeight}
                draggable={false}
                className="absolute inset-0 h-full w-full object-contain object-bottom drop-shadow-[0_26px_28px_rgba(0,0,0,0.5)] transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />
            </span>

            <video
              ref={videoRef}
              muted
              playsInline
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
              onPlaying={() => setVideoLive(true)}
              onEnded={() => {
                setVideoLive(false);
                setVideoActive(false);
              }}
              onError={() => {
                setVideoFailed(true);
                setVideoLive(false);
                setVideoActive(false);
              }}
              className={cn(
                "pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom transition-[opacity,transform] duration-500 ease-out group-hover:scale-[1.025]",
                videoActive && videoLive ? "opacity-100" : "opacity-0"
              )}
            >
              <source src={assets.mascot.animation} type="video/webm" />
            </video>
          </span>
        </button>
      </div>

      <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        {pets === 0 ? "psst — click the cat" : `pets given: ${pets} · he approves`}
      </p>
    </div>
  );
}
