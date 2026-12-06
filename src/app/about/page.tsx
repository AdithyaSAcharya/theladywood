import Image from "next/image";
import about from "@/assets/images/about.jpg";
import liveImage from "@/assets/images/gallery/live-4.jpg";
import { StatList } from "@/components/features/band/StatList";
import { BookingCta } from "@/components/features/contact/BookingCta";
import { MemberCard } from "@/components/features/members/MemberCard";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BAND_ACHIEVEMENTS,
  BAND_INTRO,
  BAND_MILESTONES,
  BAND_SOUND,
  BAND_STATS,
  BAND_STORY,
  BAND_VISION,
} from "@/content/band";
import { MEMBERS } from "@/content/members";
import { pageMetadata } from "@/lib/metadata";
import { reveal, revealStagger } from "@/lib/motion/reveal";

export const metadata = pageMetadata({
  title: "About the band",
  description:
    "The story of The Ladywood: how four friends from Bengaluru built one of the country's hardest-working live bands — our sound, our journey, our achievements and what we stand for.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero label="About the band" title="Our story" intro={BAND_INTRO} image={liveImage} imageAlt="" />

      <section aria-labelledby="story-title" className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <h2 id="story-title" className="overflow-hidden pb-1 text-6xl sm:text-7xl">
              <span className="block" {...reveal("rise")}>
                How it started
              </span>
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-bone/90" {...revealStagger()}>
              {BAND_STORY.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="lg:pt-24">
            <div className="group relative aspect-4/3 overflow-hidden" {...reveal("clip")}>
              <Image
                src={about}
                alt="The Ladywood photographed together in the studio"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[1.4s] ease-(--ease-out-expo) group-hover:scale-105"
              />
            </div>
            <StatList stats={BAND_STATS} columns={2} className="mt-6" />
          </div>
        </Container>
      </section>

      <section aria-labelledby="sound-title" className="border-y border-line bg-pine-deep py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-3 font-semibold text-ember" {...reveal("fade")}>
              Genre and sound
            </p>
            <h2 id="sound-title" className="overflow-hidden pb-1 text-6xl sm:text-7xl">
              <span className="block" {...reveal("rise", 80)}>
                Warm, loud and honest
              </span>
            </h2>
            <ul className="mt-8 flex flex-wrap gap-2" {...revealStagger("scale")}>
              {BAND_SOUND.genres.map((genre) => (
                <li
                  key={genre}
                  className="border-2 border-ember px-4 py-2 font-display text-xl font-extrabold uppercase"
                >
                  {genre}
                </li>
              ))}
            </ul>
          </div>
          <p className="self-end text-xl leading-relaxed text-bone/90" {...reveal("up", 200)}>
            {BAND_SOUND.text}
          </p>
        </Container>
      </section>

      <section aria-labelledby="journey-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading id="journey-title" label="The journey" title="Milestones" />
          <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-5" {...revealStagger()}>
            {BAND_MILESTONES.map((milestone) => (
              <li key={milestone.year} className="border-t border-line py-6 pr-2">
                <p className="font-display text-6xl font-black text-ember">{milestone.year}</p>
                <h3 className="mt-3 text-3xl">{milestone.title}</h3>
                <p className="mt-2 text-bone/80">{milestone.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="achievements-title" className="bg-bone py-20 text-pine-deep sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-3 font-semibold text-ember-deep" {...reveal("fade")}>
              Achievements
            </p>
            <h2 id="achievements-title" className="overflow-hidden pb-1 text-6xl sm:text-7xl">
              <span className="block" {...reveal("rise", 80)}>
                So far, so loud
              </span>
            </h2>
            <ul className="mt-8 divide-y divide-pine-deep/15 border-y border-pine-deep/15" {...revealStagger()}>
              {BAND_ACHIEVEMENTS.map((item) => (
                <li key={item} className="py-4 text-lg font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-end" {...reveal("up", 200)}>
            <p className="mb-3 font-semibold text-ember-deep">Identity and vision</p>
            <p className="text-2xl leading-snug font-medium sm:text-3xl">{BAND_VISION}</p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="members-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading id="members-title" label="The line-up" title="Who we are" />
          <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4" {...revealStagger()}>
            {MEMBERS.map((member) => (
              <li key={member.slug}>
                <MemberCard member={member} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <BookingCta />
    </>
  );
}
