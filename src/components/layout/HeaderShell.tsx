"use client";

import { useEffect, useState, type ReactNode } from "react";

const SOLID_AFTER_PX = 24;
const HIDE_AFTER_PX = 320;
const MIN_DELTA_PX = 6;

/**
 * Fixed header that is transparent at the top of the page, turns solid once
 * the page scrolls, hides while scrolling down and returns on the way up.
 */
export function HeaderShell({ notice, children }: { notice: ReactNode; children: ReactNode }) {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setSolid(y > SOLID_AFTER_PX);
      if (Math.abs(y - lastY) < MIN_DELTA_PX) return;
      setHidden(y > lastY && y > HIDE_AFTER_PX);
      lastY = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`group/header fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-(--ease-out-expo) focus-within:translate-y-0 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {notice}
      <div
        className={`relative border-b transition-[background-color,border-color,backdrop-filter] duration-500 has-[#mobile-menu]:border-line has-[#mobile-menu]:bg-pine-deep ${
          solid ? "border-line bg-pine/85 backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
      >
        {children}
        <div
          aria-hidden="true"
          className="scroll-progress absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-ember"
        />
      </div>
    </header>
  );
}
