import { CountUp } from "@/components/ui/CountUp";
import { reveal } from "@/lib/motion/reveal";
import type { Stat } from "@/types/content";

interface StatListProps {
  stats: Stat[];
  /** Grid columns from the small breakpoint up. */
  columns?: 2 | 4;
  className?: string;
}

/** The band's numbers in a ruled grid; counts up as it scrolls into view. */
export function StatList({ stats, columns = 4, className = "" }: StatListProps) {
  return (
    <dl
      className={`grid grid-cols-2 gap-px bg-line ${columns === 4 ? "sm:grid-cols-4" : ""} ${className}`}
      {...reveal("up")}
    >
      {stats.map((stat) => (
        <div key={stat.label} className="bg-pine py-5 pr-4">
          <dt className="text-sm text-bone-dim">{stat.label}</dt>
          <dd className="font-display text-5xl font-black">
            {stat.countUp ? <CountUp value={stat.value} /> : stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
