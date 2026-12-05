import Image from "next/image";
import about from "@/assets/images/about.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { BAND_INTRO, BAND_STATS } from "@/content/band";

export function IntroSection() {
  return (
    <section aria-labelledby="intro-title" className="py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-4/3 overflow-hidden lg:aspect-auto">
          <Image
            src={about}
            alt="The four members of The Ladywood photographed together in soft studio light"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="mb-3 font-semibold text-ember">Meet the band</p>
          <h2 id="intro-title" className="text-6xl sm:text-7xl">
            Four friends, one loud room
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-bone/90">{BAND_INTRO}</p>

          <dl className="mt-10 grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
            {BAND_STATS.map((stat) => (
              <div key={stat.label} className="bg-pine py-5 pr-4">
                <dt className="text-sm text-bone-dim">{stat.label}</dt>
                <dd className="font-display text-5xl font-black">{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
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
