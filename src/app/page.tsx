import { BookingCta } from "@/components/features/contact/BookingCta";
import { Hero } from "@/components/features/home/Hero";
import { IntroSection } from "@/components/features/home/IntroSection";
import { LineUp } from "@/components/features/home/LineUp";
import { Marquee } from "@/components/features/home/Marquee";
import { RecentShows } from "@/components/features/home/RecentShows";
import { TestimonialCarousel } from "@/components/features/testimonials/TestimonialCarousel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/content/testimonials";

// The band's four styles (from its profile) and the kinds of shows on the shows page.
const MARQUEE_ITEMS = ["Filmi", "Classical", "Folk", "Rock", "Concerts", "Exhibitions", "Weddings"];

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee items={MARQUEE_ITEMS} />
      <IntroSection />
      <LineUp />
      <RecentShows />

      {/* Shown once there are real quotes in src/content/testimonials.ts. */}
      {TESTIMONIALS.length > 0 && (
        <section aria-labelledby="testimonials-title" className="py-20 sm:py-28">
          <Container>
            <SectionHeading id="testimonials-title" label="Kind words" title="What organisers say" />
            <TestimonialCarousel testimonials={TESTIMONIALS} />
          </Container>
        </section>
      )}

      <BookingCta />
    </>
  );
}
