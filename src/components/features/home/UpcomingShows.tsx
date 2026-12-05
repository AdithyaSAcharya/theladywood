import { Suspense } from "react";
import { ShowList, ShowListSkeleton } from "@/components/features/shows/ShowList";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getShowSchedule } from "@/lib/shows";

const HOME_SHOW_COUNT = 4;

async function NextShows() {
  const { upcoming } = await getShowSchedule();
  return <ShowList shows={upcoming.slice(0, HOME_SHOW_COUNT)} />;
}

export function UpcomingShows() {
  return (
    <section aria-labelledby="shows-title" className="bg-pine-deep py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="shows-title"
          label="On the road"
          title="Upcoming shows"
          action={
            <ButtonLink href="/shows" variant="ghost" icon="arrow-right">
              All dates
            </ButtonLink>
          }
        />
        <Suspense fallback={<ShowListSkeleton rows={HOME_SHOW_COUNT} />}>
          <NextShows />
        </Suspense>
      </Container>
    </section>
  );
}
