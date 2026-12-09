import { BookingCta } from "@/components/features/contact/BookingCta";
import { FeaturedPhotos } from "@/components/features/home/FeaturedPhotos";
import { Hero } from "@/components/features/home/Hero";
import { IntroSection } from "@/components/features/home/IntroSection";
import { LatestRelease } from "@/components/features/home/LatestRelease";
import { LineUp } from "@/components/features/home/LineUp";
import { Marquee } from "@/components/features/home/Marquee";
import { UpcomingShows } from "@/components/features/home/UpcomingShows";
import { TestimonialCarousel } from "@/components/features/testimonials/TestimonialCarousel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/content/testimonials";

const MARQUEE_ITEMS = [
  "Original music",
  "Festivals",
  "Club nights",
  "Weddings",
  "Corporate events",
  "College fests",
  "Acoustic sets",
];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={MARQUEE_ITEMS} />
      <IntroSection />
      <LineUp />
      <UpcomingShows />
      <LatestRelease />
      <FeaturedPhotos />

      <section aria-labelledby="testimonials-title" className="bg-pine-deep py-20 sm:py-28">
        <Container>
          <SectionHeading id="testimonials-title" label="Kind words" title="What organisers say" />
          <TestimonialCarousel testimonials={TESTIMONIALS} />
        </Container>
      </section>

      <BookingCta />
    </>
  );
}
