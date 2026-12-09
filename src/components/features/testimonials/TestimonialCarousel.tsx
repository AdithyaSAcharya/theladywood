"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Testimonial } from "@/types/content";

/** How long each quote stays before the next one comes in. */
const QUOTE_MS = 8000;
const SWIPE_PX = 50;

const pad = (value: number) => String(value).padStart(2, "0");

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReduce(onChange: () => void) {
  const query = window.matchMedia(REDUCE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * One quote at a time, revealed word by word. Pick a person below it, use
 * the arrows (or arrow keys, or a swipe). It moves on by itself while on
 * screen, and holds still on hover, on focus, when paused, or when the
 * visitor's device asks for reduced motion.
 */
export function TestimonialCarousel({ testimonials }: { testimonials: Testimonial[] }) {
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const reduceMotion = useSyncExternalStore(
    subscribeReduce,
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => true,
  );
  const rootRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);

  const autoplay = !reduceMotion && !userPaused;
  const running = autoplay && onScreen && !held;
  const count = testimonials.length;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const go = (index: number) => setActive((index + count) % count);

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") go(active + 1);
    else if (event.key === "ArrowLeft") go(active - 1);
    else return;
    event.preventDefault();
  }

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Kind words from organisers"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      // Keyboard focus holds the quote still; a mouse click on a person doesn't.
      onFocus={(event) => {
        if (event.target.matches(":focus-visible")) setHeld(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
      }}
      onTouchStart={(event) => {
        touchX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const dx = event.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > SWIPE_PX) go(active + (dx < 0 ? 1 : -1));
      }}
      className="grid gap-10 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16"
    >
      <div>
        <div aria-hidden="true" className="mb-1 flex items-start justify-between">
          <span className="h-[0.45em] font-display text-8xl leading-[0.75] font-black text-ember">“</span>
          <span className="font-semibold text-ember tabular-nums">
            {pad(active + 1)} / {pad(count)}
          </span>
        </div>
        {/* All quotes share one grid cell, so the box is as tall as the longest and never jumps. */}
        <div className="grid" aria-live={running ? "off" : "polite"}>
          {testimonials.map((item, index) => {
            const shown = index === active;
            return (
              <figure
                key={item.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${count}`}
                aria-hidden={!shown}
                className={`relative col-start-1 row-start-1 flex flex-col transition-opacity duration-500 ${
                  shown ? "opacity-100" : "invisible opacity-0"
                }`}
              >
                <blockquote className="flex-1 text-2xl leading-snug font-medium text-balance sm:text-3xl lg:text-4xl">
                  {/* Only the quote on show is split into words, so its words animate in each time. */}
                  {shown ? <Words key={active} text={item.quote} /> : item.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="grid size-12 shrink-0 place-items-center bg-ember font-display text-xl font-black text-pine-deep"
                  >
                    {initials(item.role)}
                  </span>
                  <span>
                    <span className="block font-semibold">{item.name}</span>
                    <span className="block text-sm text-bone-dim">
                      {item.role} · {item.event}
                    </span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col justify-end gap-6">
        <ul className="grid grid-cols-3 gap-3 lg:grid-cols-1 lg:gap-1">
          {testimonials.map((item, index) => {
            const shown = index === active;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => go(index)}
                  aria-current={shown}
                  aria-label={`Show the quote from ${item.name}, ${item.event}`}
                  className={`group flex h-full w-full flex-col justify-between gap-3 py-3 text-left transition-colors lg:py-5 ${
                    shown ? "text-bone" : "text-bone-dim hover:text-bone"
                  }`}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="hidden font-display text-lg font-bold text-ember tabular-nums lg:inline">
                      {pad(index + 1)}
                    </span>
                    <span className="text-sm leading-snug font-semibold sm:text-base">{item.role}</span>
                  </span>
                  <span aria-hidden="true" className="relative block h-0.5 overflow-hidden bg-line">
                    {shown && (
                      <span
                        key={`${active}-${autoplay}`}
                        onAnimationEnd={autoplay ? () => go(active + 1) : undefined}
                        className={`absolute inset-0 bg-ember ${autoplay ? "quote-progress" : ""}`}
                        style={
                          {
                            "--quote-ms": `${QUOTE_MS}ms`,
                            animationPlayState: running ? "running" : "paused",
                          } as CSSProperties
                        }
                      />
                    )}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ControlButton label="Previous quote" icon="chevron-left" onClick={() => go(active - 1)} />
          <ControlButton label="Next quote" icon="chevron-right" onClick={() => go(active + 1)} />
          {!reduceMotion && (
            <ControlButton
              label={userPaused ? "Play quotes" : "Pause quotes"}
              icon={userPaused ? "play" : "pause"}
              onClick={() => setUserPaused((paused) => !paused)}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function Words({ text }: { text: string }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className="quote-word" style={{ "--d": `${index * 28}ms` } as CSSProperties}>
        {word}
      </span>
    </span>
  ));
}

function ControlButton({
  label,
  icon,
  onClick,
}: {
  label: string;
  icon: "chevron-left" | "chevron-right" | "play" | "pause";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="grid size-12 place-items-center border border-line transition-colors hover:border-ember hover:text-ember active:scale-95"
    >
      <Icon name={icon} size={20} />
    </button>
  );
}

/** "Music festival" → "MF": a monogram until real photos are added. */
function initials(text: string) {
  return text
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}
