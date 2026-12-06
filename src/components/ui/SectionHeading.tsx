import type { ReactNode } from "react";
import { reveal } from "@/lib/motion/reveal";

interface SectionHeadingProps {
  label: string;
  title: string;
  id?: string;
  action?: ReactNode;
  as?: "h1" | "h2";
}

/**
 * A small sentence-case label over a big poster title, with an optional link
 * on the right. On scroll the title rises from behind a mask and the rule
 * underneath draws itself across.
 */
export function SectionHeading({ label, title, id, action, as: Heading = "h2" }: SectionHeadingProps) {
  return (
    <div className="relative mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 pb-6 sm:mb-14">
      <div>
        <p className="mb-3 font-semibold text-ember" {...reveal("fade")}>
          {label}
        </p>
        <Heading id={id} className="overflow-hidden pb-1 text-5xl sm:text-6xl lg:text-7xl">
          <span className="block" {...reveal("rise", 80)}>
            {title}
          </span>
        </Heading>
      </div>
      {action && <div {...reveal("fade", 250)}>{action}</div>}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-line"
        {...reveal("line", 150)}
      />
    </div>
  );
}
