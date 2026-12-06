import { ShowRow } from "@/components/features/shows/ShowRow";
import { revealStagger } from "@/lib/motion/reveal";
import type { Show } from "@/types/content";

interface ShowListProps {
  shows: Show[];
  past?: boolean;
  detailed?: boolean;
  emptyMessage?: string;
}

export function ShowList({
  shows,
  past,
  detailed,
  emptyMessage = "No dates announced right now — follow us to hear first.",
}: ShowListProps) {
  if (shows.length === 0) {
    return <p className="border-y border-line py-10 text-lg text-bone/80">{emptyMessage}</p>;
  }
  return (
    <ol {...revealStagger()}>
      {shows.map((show) => (
        <ShowRow key={show.id} show={show} past={past} detailed={detailed} />
      ))}
    </ol>
  );
}

/** Placeholder rows while the schedule loads. */
export function ShowListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          className="grid animate-pulse grid-cols-[4.5rem_1fr] gap-5 border-b border-line py-6 sm:grid-cols-[6rem_1fr]"
        >
          <div className="h-20 bg-bone/10" />
          <div className="space-y-3">
            <div className="h-10 w-2/3 bg-bone/10" />
            <div className="h-5 w-1/2 bg-bone/10" />
          </div>
        </div>
      ))}
    </div>
  );
}
