"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/** How far the element follows the cursor, as a share of the cursor's distance from its centre. */
const PULL = 0.22;

interface MagneticProps {
  children: ReactNode;
  className?: string;
}

/**
 * Leans its child towards a mouse cursor hovering over it, then eases back.
 * Touch, pen and reduced-motion users get the plain element.
 */
export function Magnetic({ children, className = "" }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const offset = useRef({ x: 0, y: 0 });

  function setOffset(x: number, y: number) {
    offset.current = { x, y };
    if (ref.current) ref.current.style.translate = x || y ? `${x}px ${y}px` : "";
  }

  function handleMove(event: PointerEvent<HTMLSpanElement>) {
    const element = ref.current;
    if (!element || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Measure from where the element rests, not where it has been pulled to.
    const box = element.getBoundingClientRect();
    const centreX = box.left - offset.current.x + box.width / 2;
    const centreY = box.top - offset.current.y + box.height / 2;
    setOffset((event.clientX - centreX) * PULL, (event.clientY - centreY) * PULL);
  }

  return (
    <span
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset(0, 0)}
      className={`inline-flex transition-[translate] duration-500 ease-(--ease-out-expo) ${className}`}
    >
      {children}
    </span>
  );
}
