"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import { reveal } from "@/lib/motion/reveal";

const WORD = "Ladywood";
/** How far (in letters) the swell spreads either side of the pointer. */
const SPREAD = 1.6;

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * The giant footer wordmark. Under a mouse, the letters swell like an
 * equaliser around the pointer and warm to ember; a tap sends a wave
 * through the whole word. Decorative only, so it's hidden from screen readers.
 */
export function FooterWordmark() {
  const lettersRef = useRef<HTMLSpanElement>(null);

  function letters() {
    return Array.from(lettersRef.current?.children ?? []) as HTMLElement[];
  }

  function handleMove(event: PointerEvent<HTMLParagraphElement>) {
    if (event.pointerType !== "mouse" || reducedMotion()) return;
    for (const letter of letters()) {
      const box = letter.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (box.left + box.width / 2)) / box.width;
      const lift = Math.max(0, 1 - distance / SPREAD);
      letter.style.setProperty("--lift", lift.toFixed(3));
    }
  }

  function handleLeave() {
    for (const letter of letters()) letter.style.setProperty("--lift", "0");
  }

  function handleTap(event: PointerEvent<HTMLParagraphElement>) {
    if (event.pointerType === "mouse" || reducedMotion()) return;
    const word = lettersRef.current;
    if (!word) return;
    // Restart the wave if it's already running.
    word.classList.remove("wordmark-wave");
    void word.offsetWidth;
    word.classList.add("wordmark-wave");
  }

  return (
    <p
      aria-hidden="true"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerDown={handleTap}
      className="-mt-[0.3em] overflow-hidden pt-[0.3em] font-display text-[clamp(4rem,17vw,15rem)] leading-[0.8] font-black uppercase select-none"
    >
      <span
        ref={lettersRef}
        className="block"
        onAnimationEnd={(event) => {
          if (event.target === event.currentTarget.lastElementChild)
            event.currentTarget.classList.remove("wordmark-wave");
        }}
        {...reveal("rise")}
      >
        {[...WORD].map((char, index) => (
          <span key={index} className="wordmark-letter" style={{ "--i": index } as CSSProperties}>
            {char}
          </span>
        ))}
      </span>
    </p>
  );
}
