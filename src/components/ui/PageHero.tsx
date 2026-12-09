import Image, { type StaticImageData } from "next/image";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  label: string;
  title: string;
  intro: string;
  /** Shown whole, never cropped, so every face in it stays visible on any screen. */
  image?: StaticImageData;
  imageAlt?: string;
}

/**
 * Opening band of an inner page: a poster-sized title, and an optional photo
 * beside it on laptops and below it on phones. Plays its entrance on load, so
 * it never waits for the scroll script.
 */
export function PageHero({ label, title, intro, image, imageAlt = "" }: PageHeroProps) {
  return (
    <section className="border-b border-line pt-32 pb-14 sm:pt-40 sm:pb-20">
      <Container
        className={image ? "grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-14" : ""}
      >
        <div>
          <p className="mb-4 animate-fade-in font-semibold text-ember anim-delay-100">{label}</p>
          <h1
            className={`max-w-5xl overflow-hidden pb-[0.04em] text-[clamp(3.5rem,11vw,9rem)] ${image ? "lg:text-[clamp(3.5rem,6.5vw,7rem)]" : ""}`}
          >
            <span className="block animate-rise anim-delay-150">{title}</span>
          </h1>
          <p className="mt-6 max-w-2xl animate-fade-up text-lg text-bone/85 anim-delay-400 sm:text-xl">{intro}</p>
        </div>

        {image && (
          // At its own shape: no crop. On laptops its height is capped so the whole header fits one screen.
          <div className="animate-fade-up overflow-hidden anim-delay-300 lg:justify-self-end">
            <Image
              src={image}
              alt={imageAlt}
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="h-auto w-full animate-settle lg:max-h-[min(68svh,42rem)] lg:w-auto"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
