import Image from "next/image";
import about from "@/assets/images/shows/2025-08-matecia-2.jpg";
import bandOnStage from "@/assets/images/shows/2026-11-koppa-3.jpg";
import { StatList } from "@/components/features/band/StatList";
import { BookingCta } from "@/components/features/contact/BookingCta";
import { MemberCard } from "@/components/features/members/MemberCard";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SITE_CONFIG } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { BAND_ACHIEVEMENTS, BAND_INTRO, BAND_SOUND, BAND_STATS, BAND_STORY, BAND_VISION } from "@/content/band";
import { MEMBERS } from "@/content/members";
import { pageMetadata } from "@/lib/metadata";
import { reveal, revealStagger } from "@/lib/motion/reveal";

export const metadata = pageMetadata({
  title: "About the band",
  description:
    "The Ladywood is an all-female collective of elite instrumentalists redefining contemporary folk and fusion: who we are, what we play, our line-up and what we have done so far.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About the band"
        title="Our story"
        intro={BAND_INTRO}
        image={bandOnStage}
        imageAlt="The Ladywood in festive silk on a red stage, with a hand drum, drumsticks, a bass guitar, a bamboo flute, a keyboard and an electric guitar"
      />

      <section aria-labelledby="story-title" className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <div>
            <h2 id="story-title" className="overflow-hidden pb-1 text-6xl sm:text-7xl">
              <span className="block" {...reveal("rise")}>
                Introduction
              </span>
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-bone/90" {...revealStagger()}>
              <p className="text-2xl leading-snug font-medium text-bone sm:text-3xl">{SITE_CONFIG.tagline}</p>
              {BAND_STORY.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="lg:pt-24">
            <div className="group relative aspect-4/3 overflow-hidden" {...reveal("clip")}>
              <Image
                src={about}
                alt="The four members of The Ladywood in matching red tops at an exhibition hall"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[50%_20%] transition-transform duration-[1.4s] ease-(--ease-out-expo) group-hover:scale-105"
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
                Genres and styles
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

      <section aria-labelledby="lineup-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading id="lineup-title" label="Instruments" title="Four roles, one sound" />
          <ul {...revealStagger("up", 80)}>
            {MEMBERS.map((member) => (
              <li key={member.slug} className="border-b border-line">
                <Link
                  href={`/band/${member.slug}`}
                  className="group grid items-baseline gap-x-6 gap-y-1 py-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,3fr)_minmax(0,4fr)_auto]"
                >
                  <span className="font-display text-4xl font-extrabold uppercase transition-colors group-hover:text-ember sm:text-5xl">
                    {member.nickname}
                  </span>
                  <span className="text-lg font-semibold">
                    {member.role} <span className="font-normal text-bone-dim">· {member.shortName}</span>
                  </span>
                  <span className="text-lg text-bone/80">{member.vibe}</span>
                  <Icon
                    name="arrow-right"
                    size={22}
                    className="hidden text-ember transition-transform group-hover:translate-x-1 sm:block"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="achievements-title" className="bg-bone py-20 text-pine-deep sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="mb-3 font-semibold text-ember-deep" {...reveal("fade")}>
              Between the four of us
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
            <p className="mb-3 font-semibold text-ember-deep">What we believe</p>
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
