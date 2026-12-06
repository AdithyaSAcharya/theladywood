import Image from "next/image";
import about from "@/assets/images/about.jpg";
import { StatList } from "@/components/features/band/StatList";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { BAND_INTRO, BAND_STATS } from "@/content/band";
import { reveal } from "@/lib/motion/reveal";

export function IntroSection() {
  return (
    <section aria-labelledby="intro-title" className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="group relative aspect-4/3 overflow-hidden lg:aspect-auto" {...reveal("clip")}>
          <Image
            src={about}
            alt="The four members of The Ladywood photographed together in soft studio light"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.6s] ease-(--ease-out-expo) group-hover:scale-105"
          />
        </div>

        <div>
          <p className="mb-3 font-semibold text-ember" {...reveal("fade")}>
            Meet the band
          </p>
          <h2 id="intro-title" className="overflow-hidden pb-1 text-6xl sm:text-7xl">
            <span className="block" {...reveal("rise", 80)}>
              Classical soul, rock energy
            </span>
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-bone/90" {...reveal("up", 150)}>
            {BAND_INTRO}
          </p>

          <StatList stats={BAND_STATS} className="mt-10" />

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4" {...reveal("up", 100)}>
            <ButtonLink href="/about" variant="outline" icon="arrow-right">
              Our story
            </ButtonLink>
            <ButtonLink href="/band" variant="ghost">
              Meet the members
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
