"use client";

import { Icon } from "@/components/ui/Icon";
import { scrollToTop } from "@/lib/scrollToTop";

const ARROW = "-rotate-90 transition-[translate] duration-500 ease-(--ease-out-expo)";

/** The footer's back-to-top link. */
export function BackToTop() {
  return (
    <button type="button" onClick={scrollToTop} className="group inline-flex items-center gap-2 hover:text-ember">
      Back to top
      {/* One arrow leaves through the top as another arrives from below. */}
      <span className="relative grid size-8 place-items-center overflow-hidden border border-line transition-colors group-hover:border-ember">
        <Icon name="arrow-right" size={16} className={`${ARROW} group-hover:-translate-y-8`} />
        <Icon
          name="arrow-right"
          size={16}
          className={`${ARROW} absolute inset-0 m-auto translate-y-8 group-hover:translate-y-0`}
        />
      </span>
    </button>
  );
}
