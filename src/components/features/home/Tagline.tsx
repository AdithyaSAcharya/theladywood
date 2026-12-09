import type { CSSProperties } from "react";
import { SITE_CONFIG } from "@/config/site";

const START_MS = 550;
const STEP_MS = 55;

/**
 * The band's tagline on the homepage. The words rise in one by one; then, every
 * few seconds, a band of light sweeps across the whole line. The light is an exact
 * copy of the text laid over it and shown only through a moving mask.
 */
export function Tagline({ className = "" }: { className?: string }) {
  const words = SITE_CONFIG.tagline.split(" ");
  const line = (animated: boolean) =>
    words.map((word, index) => (
      <span key={index}>
        {index > 0 && " "}
        <span
          className={animated ? "tagline-word" : "inline-block"}
          style={animated ? ({ "--d": `${START_MS + index * STEP_MS}ms` } as CSSProperties) : undefined}
        >
          {word}
        </span>
      </span>
    ));

  return (
    <p className={className}>
      <span className="relative block">
        {line(true)}
        <span aria-hidden="true" className="tagline-shine absolute inset-0">
          {line(false)}
        </span>
      </span>
    </p>
  );
}
