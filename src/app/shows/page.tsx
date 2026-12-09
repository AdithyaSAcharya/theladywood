import heroPhoto from "@/assets/images/shows/2025-02-bengaluru-2.jpg";
import { BookingCta } from "@/components/features/contact/BookingCta";
import { ShowStory } from "@/components/features/shows/ShowStory";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { SHOWS } from "@/content/shows";
import { pageMetadata } from "@/lib/metadata";
import { musicEventsJsonLd } from "@/lib/structured-data";

export const metadata = pageMetadata({
  title: "Some of our shows",
  description:
    "Photos from some of The Ladywood's shows: exhibitions in Bengaluru and Delhi, the Matecia concert at Yashobhoomi and a wedding reception in Koppa.",
  path: "/shows",
});

export default function ShowsPage() {
  return (
    <>
      <PageHero
        label="Shows"
        title="Some of our shows"
        intro="Exhibitions, concerts and weddings: a few of the stages we have played, in photos. Select any photo to see it full screen."
        image={heroPhoto}
        imageAlt="The four members of The Ladywood on stage in black, with drumsticks, a bamboo flute, a bass guitar and a keyboard"
      />
      <section aria-label="Shows" className="py-16 sm:py-24">
        <Container>
          {SHOWS.map((show, index) => (
            <ShowStory key={show.slug} show={show} number={index + 1} total={SHOWS.length} />
          ))}
        </Container>
      </section>
      <BookingCta title="Bring us to your stage" />
      <JsonLd data={musicEventsJsonLd(SHOWS)} />
    </>
  );
}
