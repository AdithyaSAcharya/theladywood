import Image from "next/image";
import bandPhoto from "@/assets/images/band.jpg";
import { StatList } from "@/components/features/band/StatList";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SplitText } from "@/components/ui/SplitText";
import { BAND_INTRO, BAND_STATS } from "@/content/band";
import { reveal, revealStagger } from "@/lib/motion/reveal";

export function IntroSection() {
  return (
    <section aria-labelledby="intro-title" className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="group relative aspect-4/5 overflow-hidden lg:aspect-auto" {...reveal("clip")}>
          <div className="absolute inset-0" {...reveal("zoom")}>
            <Image
              src={bandPhoto}
              alt="The four members of The Ladywood striking playful poses together in front of a gilt-framed mirror"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[50%_70%] transition-transform duration-[1.6s] ease-(--ease-out-expo) group-hover:scale-105"
            />
          </div>
        </div>

        <div>
          <p className="mb-3 font-semibold text-ember" {...revealStagger("letter", 35)}>
            <SplitText by="letter" text="Meet the band" />
          </p>
          <h2 id="intro-title" className="text-6xl sm:text-7xl" {...revealStagger("word", 110)}>
            <SplitText mask text="Classical soul, rock energy" />
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-bone/90" {...revealStagger("blur", 22)}>
            <SplitText text={BAND_INTRO} />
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
