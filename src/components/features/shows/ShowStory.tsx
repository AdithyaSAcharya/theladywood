import { ShowPhotos } from "@/components/features/shows/ShowPhotos";
import { formatShowDates } from "@/lib/dates";
import { reveal, revealStagger } from "@/lib/motion/reveal";
import type { Show } from "@/types/content";

interface ShowStoryProps {
  show: Show;
  /** Position in the list, from 1. */
  number: number;
  total: number;
}

const pad = (value: number) => String(value).padStart(2, "0");

/** One show on the shows page: its details stay in view on large screens while its photos scroll past. */
export function ShowStory({ show, number, total }: ShowStoryProps) {
  const details = [
    { term: "When", value: <time dateTime={show.startDate}>{formatShowDates(show)}</time> },
    { term: "Where", value: [show.venue, show.city].filter(Boolean).join(", ") },
    ...(show.presenter ? [{ term: "Presented by", value: show.presenter }] : []),
    { term: "Photos", value: show.photos.length },
  ];

  return (
    <article
      id={show.slug}
      aria-labelledby={`${show.slug}-title`}
      className="scroll-mt-20 border-t border-line py-12 first:border-t-0 first:pt-0 sm:py-20 lg:grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-14"
    >
      <header className="mb-8 lg:sticky lg:top-28 lg:mb-0 lg:self-start">
        <p
          className="flex items-center gap-3 font-display text-lg font-extrabold text-ember uppercase"
          {...reveal("fade")}
        >
          <span>
            {pad(number)} <span className="text-bone-dim">/ {pad(total)}</span>
          </span>
          <span aria-hidden="true" className="h-0.5 w-8 bg-ember" />
          <span>{show.kind}</span>
        </p>
        <h2
          id={`${show.slug}-title`}
          className="mt-4 overflow-hidden pb-1 text-5xl text-balance sm:text-6xl xl:text-7xl"
        >
          <span className="block" {...reveal("rise", 80)}>
            {show.event}
          </span>
        </h2>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-5" {...revealStagger("up", 70)}>
          {details.map((detail) => (
            <div key={detail.term}>
              <dt className="text-sm text-bone-dim">{detail.term}</dt>
              <dd className="mt-0.5 text-lg font-semibold">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div {...reveal("up", 120)}>
        <ShowPhotos show={show} />
      </div>
    </article>
  );
}
