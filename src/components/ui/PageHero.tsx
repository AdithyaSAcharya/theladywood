import Image, { type StaticImageData } from "next/image";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  label: string;
  title: string;
  intro: string;
  image?: StaticImageData;
  imageAlt?: string;
}

/** Opening band of an inner page: a poster-sized title over an optional dimmed photo. */
export function PageHero({ label, title, intro, image, imageAlt = "" }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line pt-36 pb-16 sm:pt-44 sm:pb-24">
      {image && (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="-z-20 object-cover opacity-45"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-pine via-pine/70 to-pine/20" />
        </>
      )}
      <Container>
        <p className="mb-4 font-semibold text-ember">{label}</p>
        <h1 className="max-w-5xl text-[clamp(3.5rem,11vw,9rem)]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-bone/85 sm:text-xl">{intro}</p>
      </Container>
    </section>
  );
}
