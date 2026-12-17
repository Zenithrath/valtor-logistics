"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Zero-rerender GPU-accelerated adaptation of snapcn Title Sweep.
 * Animates a molten amber-gold light band sweeping across the typography,
 * cutting in the dark to the second title, while pulling back smoothly on GPU.
 * Mutates only DOM refs inside rAF (0 React re-renders per frame).
 */

const SWEEP_FIRST = [
  0, 3, 7, 11, 15, 19, 23, 27, 32, 37, 42, 46, 50, 53, 55, 57, 58, 59, 60, 62,
  65, 68, 72, 76, 81, 86, 90, 94, 97, 100, 100, 100, 100, 100, 100, 100,
];

const SWEEP_LAST = [
  0, 2, 5, 9, 13, 18, 23, 28, 33, 38, 42, 46, 49, 51, 53, 55, 56, 57, 58, 59,
  60, 60.5, 61, 61.5, 62, 62.5, 63, 63.5, 64, 64.5, 65, 65.5, 66, 66.5, 67,
  67.5, 68, 68.5, 69, 69.5,
];

const TITLE_FRAMES = 34;
const TOTAL_FRAMES = 72;
const PULL_BACK = 0.00115;

function sample(table: readonly number[], at: number): number {
  const i = Math.min(Math.max(Math.floor(at), 0), table.length - 1);
  const from = table[i] ?? 0;
  const to = table[i + 1] ?? from;
  return from + (to - from) * Math.min(1, Math.max(0, at - i));
}

const SWEEP_GRADIENT =
  "linear-gradient(90deg, #000000 0%, #000000 24%, #2B1002 34%, #9E3F18 42%, #EB7535 47%, #F5C38A 50%, #EB7535 53%, #9E3F18 58%, #2B1002 66%, #000000 76%, #000000 100%)";

export default function TitleSweepIntro({
  titles = ["VALTOR FREIGHT", "VALTOR"],
  onComplete,
}: {
  titles?: string[];
  onComplete?: () => void;
}) {
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);
  const finishedRef = useRef(false);

  const finishIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    const overlay = overlayRef.current;
    if (overlay) {
      overlay.style.opacity = "0";
      overlay.style.transform = "translate3d(0, -14px, 0)";
      overlay.style.pointerEvents = "none";
    }
    document.body.style.overflow = "";
    window.setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, 450);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDone(true);
      onComplete?.();
      return;
    }

    finishedRef.current = false;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const firstTitle = titles[0] ?? "VALTOR FREIGHT";
    const secondTitle = titles[1] ?? "VALTOR";
    let activeTitleIdx = 0;

    if (textRef.current) {
      textRef.current.textContent = firstTitle;
      textRef.current.style.letterSpacing = "-0.02em";
    }

    let rafId = 0;
    const startMs = performance.now();
    const fps = 30;

    const tick = (now: number) => {
      if (finishedRef.current) return;

      const f = ((now - startMs) / 1000) * fps;
      const textEl = textRef.current;
      const stageEl = stageRef.current;

      if (f >= TOTAL_FRAMES) {
        finishIntro();
        return;
      }

      const nextIdx = f >= TITLE_FRAMES ? 1 : 0;
      const age = nextIdx === 1 ? f - TITLE_FRAMES : f;

      if (nextIdx !== activeTitleIdx && textEl) {
        activeTitleIdx = nextIdx;
        textEl.textContent = nextIdx === 1 ? secondTitle : firstTitle;
        textEl.style.letterSpacing = nextIdx === 1 ? "0.08em" : "-0.02em";
        textEl.style.fontSize =
          nextIdx === 1
            ? "clamp(3.2rem, 11vw, 9.2rem)"
            : "clamp(2.2rem, 7.2vw, 6.4rem)";
      }

      const progressPct = sample(
        nextIdx === 1 ? SWEEP_LAST : SWEEP_FIRST,
        age
      );

      // Invert percentage so the bright center travels cleanly left -> right across the letters
      const bgX = (100 - progressPct).toFixed(2);
      const zoom = Math.max(0.86, 1 - PULL_BACK * f).toFixed(4);

      if (textEl) {
        textEl.style.backgroundPosition = `${bgX}% 50%`;
      }
      if (stageEl) {
        stageEl.style.transform = `translate3d(0, 0, 0) scale3d(${zoom}, ${zoom}, 1)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      aria-label="VALTOR Opening Sequence"
      style={{
        transition:
          "opacity 450ms cubic-bezier(0.22, 1, 0.36, 1), transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "opacity, transform",
      }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black"
    >
      <div
        ref={stageRef}
        style={{ willChange: "transform" }}
        className="flex items-center justify-center px-6 text-center"
      >
        <span
          ref={textRef}
          style={{
            backgroundImage: SWEEP_GRADIENT,
            backgroundSize: "340% 100%",
            backgroundPosition: "100% 50%",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            fontSize: "clamp(2.2rem, 7.2vw, 6.4rem)",
            letterSpacing: "-0.02em",
            willChange: "background-position",
          }}
          className="select-none font-sans font-semibold leading-none whitespace-nowrap"
        >
          {titles[0] ?? "VALTOR FREIGHT"}
        </span>
      </div>

      {/* Subtle Bottom Metadata & Skip */}
      <div className="absolute inset-x-0 bottom-7 flex items-center justify-between px-6 sm:px-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
          VALTOR MARITIME · GLOBAL FREIGHT
        </span>
        <button
          type="button"
          onClick={finishIntro}
          className="cursor-pointer font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/45 transition-colors hover:text-[#E3C13B]"
        >
          Skip Intro ↗
        </button>
      </div>
    </div>
  );
}
