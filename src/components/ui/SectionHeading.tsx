import type { ReactNode } from "react";

interface SectionHeadingProps {
  label: string;
  title: string;
  id?: string;
  action?: ReactNode;
  as?: "h1" | "h2";
}

/** A small sentence-case label over a big poster title, with an optional link on the right. */
export function SectionHeading({ label, title, id, action, as: Heading = "h2" }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-b border-line pb-6 sm:mb-14">
      <div>
        <p className="mb-3 font-semibold text-ember">{label}</p>
        <Heading id={id} className="text-5xl sm:text-6xl lg:text-7xl">
          {title}
        </Heading>
      </div>
      {action}
    </div>
  );
}
