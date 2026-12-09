import Image from "next/image";
import Link from "next/link";
import hero from "@/assets/images/hero.jpg";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Magnetic } from "@/components/ui/Magnetic";
import { Tagline } from "@/components/features/home/Tagline";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SHOWS } from "@/content/shows";
import { dateParts } from "@/lib/dates";

/** Points to the newest show on the shows page. */
function LatestShowChip() {
  const latest = SHOWS[0];
  if (!latest) return null;
  const { day, month } = dateParts(latest.startDate);

  return (
    <Link
      href={`/shows#${latest.slug}`}
      className="group inline-flex items-center gap-4 border border-line bg-pine-deep/70 py-2.5 pr-4 pl-2.5 backdrop-blur transition-colors hover:border-ember"
    >
      <span className="bg-ember px-2.5 py-1 text-center font-display leading-none font-black text-pine-deep uppercase">
        <span className="block text-2xl">{day}</span>
        <span className="block text-xs">{month}</span>
      </span>
      <span className="text-sm leading-snug">
        <span className="block text-bone-dim">Latest show</span>
        <span className="font-semibold">
          {latest.event} · {latest.city}
        </span>
      </span>
      <Icon name="arrow-right" size={18} className="text-ember transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/**
 * Phones: the photo fills the screen; the title sits on the dark wall above
 * the band's heads and everything else sits low, over their legs, so no text
 * covers a face. Laptops and up: the photo becomes a tall panel on the right
 * and the title is sized to stop short of it.
 */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden pt-24 pb-10 sm:pt-32 sm:pb-16">
      {/* Drifts slower than the page while scrolling; the photo settles in on load. */}
      <div className="hero-parallax absolute inset-0 -z-20 lg:left-auto lg:w-[42vw]">
        <Image
          src={hero}
          alt="The four members of The Ladywood smiling together in front of a dark stage screen"
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="animate-settle object-cover object-top lg:object-bottom"
        />
        {/* Shade only where text sits: the top for the header and title, the bottom for the buttons. On wider screens, also the panel's left edge. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(14_31_23/0.6),transparent_24%,transparent_50%,rgb(14_31_23/0.88)_76%,var(--color-pine))] lg:bg-[linear-gradient(to_right,var(--color-pine),transparent_30%),linear-gradient(to_top,var(--color-pine),transparent_28%),linear-gradient(to_bottom,rgb(14_31_23/0.7),transparent_18%)]" />
      </div>

      <Container className="hero-recede flex flex-1 flex-col lg:flex-none">
        <Tagline className="mb-4 max-w-lg text-lg font-medium text-balance max-lg:mt-auto max-lg:pt-8 sm:text-xl" />
        {/* Sized by width and by height, so the whole hero fits on short laptop screens. */}
        <h1 className="text-[length:clamp(3.5rem,min(19vw,calc((100svh_-_26rem)/1.75)),17rem)] leading-[0.8] font-black tracking-tight max-lg:order-first lg:text-[length:clamp(3.5rem,min(12vw,calc((100svh_-_26rem)/1.75)),12rem)]">
          <span className="block overflow-hidden py-[0.04em]">
            <span className="block animate-rise anim-delay-150">The</span>
          </span>{" "}
          <span className="-mt-[0.04em] block overflow-hidden py-[0.04em]">
            <span className="block animate-rise anim-delay-300">
              <span className="text-ember">Lady</span>wood
            </span>
          </span>
        </h1>

        <div className="flex flex-col gap-5 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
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
          {/* Hidden on short phones, where it would cover the band. */}
          <div className="animate-fade-up anim-delay-900 max-lg:[@media(max-height:44rem)]:hidden">
            <LatestShowChip />
          </div>
        </div>
      </Container>
    </section>
  );
}
