import Image from "next/image";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SHOWS } from "@/content/shows";
import { formatShowDates } from "@/lib/dates";
import { revealStagger } from "@/lib/motion/reveal";

/** One cover card per show, each opening that show on the shows page. A swipeable strip on phones. */
export function RecentShows() {
  return (
    <section aria-labelledby="shows-title" className="bg-pine-deep py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="shows-title"
          label="On stage"
          title="Some of our shows"
          action={
            <ButtonLink href="/shows" variant="ghost" icon="arrow-right">
              See all the photos
            </ButtonLink>
          }
        />
        <ul
          className="-mx-5 flex snap-x snap-mandatory [scrollbar-width:none] gap-4 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden"
          {...revealStagger("up")}
        >
          {SHOWS.map((show) => {
            const cover = show.photos[0];
            return (
              <li key={show.slug} className="w-[78%] max-w-80 shrink-0 snap-start sm:w-auto sm:max-w-none">
                <Link
                  href={`/shows#${show.slug}`}
                  className="group relative block aspect-3/4 overflow-hidden bg-pine-soft"
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 78vw"
                    className="object-cover transition-transform duration-[1.4s] ease-(--ease-out-expo) group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-linear-to-t from-pine-deep from-10% via-pine-deep/75 via-40% to-transparent to-70%" />
                  <span className="absolute top-3 left-3 bg-pine-deep/85 px-2.5 py-1 text-xs font-semibold tracking-wide uppercase">
                    {show.kind}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-5">
                    <span className="block text-sm font-semibold text-ember">{formatShowDates(show)}</span>
                    <span className="mt-1 block font-display text-4xl leading-[0.9] font-black uppercase transition-transform duration-500 ease-(--ease-out-expo) group-hover:-translate-y-1">
                      {show.event}
                    </span>
                    <span className="mt-3 flex items-center justify-between gap-3 border-t border-line pt-3 text-sm text-bone/85">
                      <span>{[show.venue, show.city].filter(Boolean).join(", ")}</span>
                      <span className="inline-flex shrink-0 items-center gap-1.5">
                        {show.photos.length} photos
                        <Icon
                          name="arrow-right"
                          size={16}
                          className="text-ember transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
