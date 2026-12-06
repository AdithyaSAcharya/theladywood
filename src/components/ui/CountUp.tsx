"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  /** A number with an optional suffix, such as "180+" or "24". */
  value: string;
  durationMs?: number;
}

const PATTERN = /^(\d+)(\D*)$/;

/**
 * Counts up to the value when it first scrolls into view. The server renders
 * the final value, so search engines, no-JS visitors and reduced-motion users
 * always see the real number.
 */
export function CountUp({ value, durationMs = 1600 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = PATTERN.exec(value);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Already on screen when the page loaded: leave the real number alone.
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    const target = Number(match[1]);
    const suffix = match[2];
    let frame = 0;
    setDisplay(`0${suffix}`);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          setDisplay(`${Math.round(target * eased)}${suffix}`);
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // The value never changes for a mounted stat.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
