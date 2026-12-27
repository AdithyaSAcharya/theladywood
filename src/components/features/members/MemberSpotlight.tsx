import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { CountUp } from "@/components/ui/CountUp";
import { SplitText } from "@/components/ui/SplitText";
import { reveal, revealStagger } from "@/lib/motion/reveal";
import type { Member } from "@/types/content";

interface MemberSpotlightProps {
  member: Member;
  /** Position in the line-up, from 0. Odd panels mirror the layout. */
  index: number;
  total: number;
}

/**
 * One span per letter, so each can animate on its own. Letters are grouped
 * into unbreakable words, so a long name wraps between words, never inside one.
 */
const pad = (value: number) => String(value).padStart(2, "0");

/** "K. S. Chithra" never breaks after an initial: the spaces after initials don't wrap. */
const keepInitialsTogether = (text: string) => text.replace(/\b([A-Z]\.) /g, "$1\u00a0");

/**
 * A full-width introduction for one member: her role in giant outlined
 * letters that drift with the scroll, a photo that wipes open, and her name
 * built letter by letter.
 */
export function MemberSpotlight({ member, index, total }: MemberSpotlightProps) {
  const mirrored = index % 2 === 1;

  return (
    <article
      aria-labelledby={`spotlight-${member.slug}`}
      className="relative overflow-hidden border-t border-line py-16 sm:py-24"
    >
      <p
        aria-hidden="true"
        className={`role-drift text-outline pointer-events-none px-4 font-display text-[clamp(4rem,15vw,14rem)] leading-[0.85] font-black whitespace-nowrap uppercase select-none ${
          mirrored ? "" : "text-right"
        }`}
        style={{ "--drift": mirrored ? "-10%" : "10%" } as CSSProperties}
        {...revealStagger("letter", 55)}
      >
        <SplitText by="letter" text={member.roleWord ?? member.roleTitle} />
      </p>

      <Container className="relative mt-6 grid gap-10 lg:-mt-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <Link
          href={`/band/${member.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className={`group order-2 block max-w-md lg:col-span-5 lg:max-w-none ${
            mirrored ? "lg:order-2 lg:col-start-8" : "lg:order-1"
          }`}
        >
          <ViewTransition name={`member-photo-${member.slug}`} share="morph" default="none">
            <div className="relative aspect-4/5 overflow-hidden bg-pine-soft" {...reveal("clip")}>
              <div className="absolute inset-0" {...reveal("zoom")}>
                <Image
                  src={member.image}
                  alt=""
                  fill
                  placeholder="blur"
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover transition-transform duration-[1.4s] ease-(--ease-out-expo) group-hover:scale-105"
                />
              </div>
            </div>
          </ViewTransition>
        </Link>

        {/* On phones the name follows the role word and the photo comes after. */}
        <div className={`@container order-1 lg:col-span-7 ${mirrored ? "lg:order-1" : "lg:order-2"}`}>
          <p className="flex items-center gap-4 font-semibold text-ember" {...reveal("fade")}>
            <span className="tabular-nums">
              {pad(index + 1)} / {pad(total)}
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-ember" />
            {member.nickname}
          </p>

          <h3 id={`spotlight-${member.slug}`} className="mt-4 text-[clamp(2.5rem,14cqi,7.5rem)] leading-[0.9]">
            <span className="sr-only">{member.name}</span>
            <span aria-hidden="true" className="block" {...revealStagger("letter", 45)}>
              <SplitText by="letter" text={member.name} />
            </span>
          </h3>
          <span aria-hidden="true" className="mt-6 block h-0.5 w-24 origin-left bg-ember" {...reveal("line", 450)} />

          <p className="mt-6 max-w-xl text-xl leading-relaxed text-bone/90" {...reveal("up", 550)}>
            {member.shortBio}
          </p>

          {/* The most asked-about things: her headline number and three strongest credits. */}
          <div className="mt-8 flex max-w-2xl flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
            {member.keyFact && (
              <div className="shrink-0 sm:w-40" {...reveal("up", 600)}>
                <p className="font-display text-7xl leading-none font-black text-ember">
                  {member.keyFact.countUp ? <CountUp value={member.keyFact.value} /> : member.keyFact.value}
                </p>
                <p className="mt-2 text-sm leading-snug text-bone-dim">{member.keyFact.label}</p>
              </div>
            )}
            <ul
              aria-label={`${member.shortName}'s highlights`}
              className="flex-1 border-t border-line"
              {...revealStagger("up", 90)}
            >
              {member.headlines.map((headline) => (
                <li key={headline} className="flex gap-3 border-b border-line py-3 text-lg leading-snug">
                  <span aria-hidden="true" className="mt-[0.6em] h-0.5 w-4 shrink-0 bg-ember" />
                  {keepInitialsTogether(headline)}
                </li>
              ))}
            </ul>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Instruments" {...revealStagger("scale", 80)}>
            {member.instruments.map((instrument) => (
              <li
                key={instrument}
                className="border-2 border-line px-3 py-1.5 font-display text-lg font-bold uppercase"
              >
                {instrument}
              </li>
            ))}
          </ul>

          <div className="mt-8" {...reveal("up", 700)}>
            <ButtonLink href={`/band/${member.slug}`} variant="ghost" icon="arrow-right">
              Meet {member.shortName}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </article>
  );
}
