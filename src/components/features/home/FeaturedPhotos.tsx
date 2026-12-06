import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY_IMAGES } from "@/content/gallery";
import { revealStagger } from "@/lib/motion/reveal";

const FEATURED_IDS = ["live-1", "live-2", "shoot-1", "live-3", "promo-1"];

// The first photo is a 2×2 feature tile; the other four fill the remaining squares.
const tileClass = (index: number) =>
  index === 0 ? "col-span-2 row-span-2 aspect-square sm:aspect-auto" : "aspect-square sm:aspect-auto";

export function FeaturedPhotos() {
  const photos = FEATURED_IDS.map((id) => GALLERY_IMAGES.find((image) => image.id === id)).filter(
    (image) => image !== undefined,
  );

  return (
    <section aria-labelledby="photos-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="photos-title"
          label="Gallery"
          title="Nights to remember"
          action={
            <ButtonLink href="/gallery" variant="ghost" icon="arrow-right">
              See all photos
            </ButtonLink>
          }
        />
        <ul
          className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:grid-rows-[repeat(2,minmax(13rem,1fr))] sm:gap-4"
          {...revealStagger("scale")}
        >
          {photos.map((photo, index) => (
            <li key={photo.id} className={`group relative overflow-hidden ${tileClass(index)}`}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                placeholder="blur"
                sizes={index === 0 ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 25vw, 50vw"}
                className="object-cover transition-transform duration-[1.4s] ease-(--ease-out-expo) group-hover:scale-105"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
