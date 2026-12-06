import Image, { type StaticImageData } from "next/image";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  label: string;
  title: string;
  intro: string;
  image?: StaticImageData;
  imageAlt?: string;
}

/**
 * Opening band of an inner page: a poster-sized title over an optional dimmed
 * photo. Plays its entrance on load, so it never waits for the scroll script.
 */
export function PageHero({ label, title, intro, image, imageAlt = "" }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line pt-36 pb-16 sm:pt-44 sm:pb-24">
      {image && (
        <>
          <div className="hero-parallax absolute inset-0 -z-20">
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              placeholder="blur"
              sizes="100vw"
              className="animate-settle object-cover opacity-45"
            />
          </div>
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-pine via-pine/70 to-pine/20" />
        </>
      )}
      <Container>
        <p className="mb-4 animate-fade-in font-semibold text-ember anim-delay-100">{label}</p>
        <h1 className="max-w-5xl overflow-hidden pb-[0.04em] text-[clamp(3.5rem,11vw,9rem)]">
          <span className="block animate-rise anim-delay-150">{title}</span>
        </h1>
        <p className="mt-6 max-w-2xl animate-fade-up text-lg text-bone/85 anim-delay-400 sm:text-xl">{intro}</p>
      </Container>
    </section>
  );
}
