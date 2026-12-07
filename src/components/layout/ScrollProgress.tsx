"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { scrollToTop } from "@/lib/scrollToTop";

/** How far down the page (in viewport heights) the back-to-top button appears. */
const SHOW_AFTER_SCREENS = 0.8;

/**
 * A reading-progress bar pinned to the top edge, and a floating back-to-top
 * button whose outline fills as the page scrolls. Driven by one scroll
 * listener, so it works in every browser.
 */
export function ScrollProgress({ raised = false }: { raised?: boolean }) {
  const barRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<SVGRectElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      if (barRef.current) barRef.current.style.scale = `${progress} 1`;
      if (outlineRef.current) outlineRef.current.style.strokeDashoffset = String(100 - progress * 100);
      setVisible(window.scrollY > window.innerHeight * SHOW_AFTER_SCREENS);
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <div
        ref={barRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 bg-ember"
      />

      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        inert={!visible}
        className={`group fixed right-4 z-40 grid size-12 place-items-center bg-pine/85 text-bone backdrop-blur-md transition-[translate,opacity,color] duration-500 ease-(--ease-out-expo) hover:text-ember active:scale-95 sm:right-6 ${
          raised ? "bottom-20 sm:bottom-24" : "bottom-4 sm:bottom-6"
        } ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}
      >
        {/* Faint frame, and an ember frame that fills as the page scrolls. */}
        <svg aria-hidden="true" className="absolute inset-0 size-full overflow-visible" viewBox="0 0 48 48" fill="none">
          <rect x="0.5" y="0.5" width="47" height="47" className="stroke-line" />
          <rect
            ref={outlineRef}
            x="0.5"
            y="0.5"
            width="47"
            height="47"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset="100"
            className="stroke-ember"
            strokeWidth="2"
          />
        </svg>
        <span className="relative grid size-6 place-items-center overflow-hidden">
          <Icon
            name="arrow-right"
            size={18}
            className="-rotate-90 transition-[translate] duration-500 ease-(--ease-out-expo) group-hover:-translate-y-6"
          />
          <Icon
            name="arrow-right"
            size={18}
            className="absolute inset-0 m-auto translate-y-6 -rotate-90 transition-[translate] duration-500 ease-(--ease-out-expo) group-hover:translate-y-0"
          />
        </span>
      </button>
    </>
  );
}
