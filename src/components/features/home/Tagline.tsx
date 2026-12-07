import type { CSSProperties } from "react";
import { SITE_CONFIG } from "@/config/site";

const START_MS = 550;
const STEP_MS = 55;

/** The band's tagline, revealed word by word on the homepage. */
export function Tagline({ className = "" }: { className?: string }) {
  const words = SITE_CONFIG.tagline.split(" ");
  return (
    <p className={className}>
      {words.map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <span className="tagline-word" style={{ "--d": `${START_MS + index * STEP_MS}ms` } as CSSProperties}>
            {word}
          </span>
        </span>
      ))}
    </p>
  );
}
