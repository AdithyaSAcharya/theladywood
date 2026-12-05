import { GalleryGrid } from "@/components/features/gallery/GalleryGrid";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from "@/content/gallery";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Photo gallery",
  description: "Live performance photographs, band photoshoots and promotional images of The Ladywood.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        label="Gallery"
        title="Through the lens"
        intro="Live nights, studio shoots and the artwork in between. Select any photo to view it full screen."
      />
      <section aria-label="Photos" className="py-16 sm:py-20">
        <Container>
          <GalleryGrid images={GALLERY_IMAGES} categories={GALLERY_CATEGORIES} />
        </Container>
      </section>
    </>
  );
}
