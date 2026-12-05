import { Suspense } from "react";
import liveImage from "@/assets/images/gallery/live-3.jpg";
import { BookingCta } from "@/components/features/contact/BookingCta";
import { ShowList, ShowListSkeleton } from "@/components/features/shows/ShowList";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/metadata";
import { getShowSchedule } from "@/lib/shows";
import { musicEventsJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Shows and events",
  description:
    "Upcoming The Ladywood shows: dates, venues, cities, timings and tickets. Plus a look back at recent performances.",
  path: "/shows",
});

async function Schedule() {
  const { upcoming, past } = await getShowSchedule();
  return (
    <>
      <section aria-labelledby="upcoming-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading id="upcoming-title" label={`${upcoming.length} dates announced`} title="Upcoming" />
          <ShowList shows={upcoming} detailed />
        </Container>
      </section>

      {past.length > 0 && (
        <section aria-labelledby="past-title" className="bg-pine-deep py-20 sm:py-28">
          <Container>
            <SectionHeading id="past-title" label="Recently played" title="Past shows" />
            <ShowList shows={past} past />
          </Container>
        </section>
      )}
      <JsonLd data={musicEventsJsonLd(upcoming)} />
    </>
  );
}

export default function ShowsPage() {
  return (
    <>
      <PageHero
        label="Shows and events"
        title="On the road"
        intro="Dates, venues and tickets for every announced show. Want us in your city or at your event? Get in touch."
        image={liveImage}
      />
      <Suspense
        fallback={
          <Container className="py-20 sm:py-28">
            <ShowListSkeleton rows={5} />
          </Container>
        }
      >
        <Schedule />
      </Suspense>
      <BookingCta title="Bring us to your stage" />
    </>
  );
}
