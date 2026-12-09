import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import hero from "@/assets/images/hero.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Magnetic } from "@/components/ui/Magnetic";
import { Tagline } from "@/components/features/home/Tagline";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { dateParts } from "@/lib/dates";
import { getShowSchedule } from "@/lib/shows";

async function NextShowChip() {
  const { upcoming } = await getShowSchedule();
  const next = upcoming[0];
  if (!next) return null;
  const { day, month } = dateParts(next.date);

  return (
    <Link
      href="/shows"
      className="group inline-flex items-center gap-4 border border-line bg-pine-deep/70 py-2.5 pr-4 pl-2.5 backdrop-blur transition-colors hover:border-ember"
    >
      <span className="animate-pulse-ring bg-ember px-2.5 py-1 text-center font-display leading-none font-black text-pine-deep uppercase">
        <span className="block text-2xl">{day}</span>
        <span className="block text-xs">{month}</span>
      </span>
      <span className="text-sm leading-snug">
        <span className="block text-bone-dim">Next show</span>
        <span className="font-semibold">
          {next.city} · {next.venue}
        </span>
      </span>
      <Icon name="arrow-right" size={18} className="text-ember transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-16">
      {/* Drifts slower than the page while scrolling; the photo settles in on load. */}
      <div className="hero-parallax absolute inset-0 -z-20">
        <Image
          src={hero}
          alt="The Ladywood on stage under red and violet lights, in front of a crowd with hands in the air"
          fill
          priority
          placeholder="blur"
          sizes="100vw"
          className="animate-settle object-cover object-top"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-pine via-pine/40 to-pine/10" />

      <Container className="hero-recede">
        <Tagline className="mb-4 max-w-lg text-lg font-medium text-balance sm:text-xl" />
        {/* Sized by width and by height, so the whole hero fits on short laptop screens. */}
        <h1 className="text-[length:clamp(3.5rem,min(19vw,calc((100svh_-_26rem)/1.75)),17rem)] leading-[0.8] font-black tracking-tight">
          <span className="block overflow-hidden py-[0.04em]">
            <span className="block animate-rise anim-delay-150">The</span>
          </span>{" "}
          <span className="-mt-[0.04em] block overflow-hidden py-[0.04em]">
            <span className="block animate-rise anim-delay-300">
              <span className="text-ember">Lady</span>wood
            </span>
          </span>
        </h1>

        <div className="mt-6 flex flex-col gap-5 sm:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex animate-fade-up flex-wrap gap-3 anim-delay-750">
            <Magnetic>
              <ButtonLink href="/contact" icon="arrow-right">
                Book the band
              </ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="/band" variant="outline" icon="arrow-up-right">
                Meet the band
              </ButtonLink>
            </Magnetic>
          </div>
          <div className="animate-fade-up anim-delay-900">
            <Suspense fallback={null}>
              <NextShowChip />
            </Suspense>
          </div>
        </div>
      </Container>
    </section>
  );
}
