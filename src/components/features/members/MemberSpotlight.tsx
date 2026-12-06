import Image from "next/image";
import Link from "next/link";
import { ViewTransition, type CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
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
function Letters({ text }: { text: string }) {
  return text.split(" ").map((word, wordIndex) => (
    <span key={wordIndex}>
      {wordIndex > 0 && " "}
      <span className="inline-block whitespace-nowrap">
        {[...word].map((char, position) => (
          <span key={position} data-reveal-item="" className="inline-block">
            {char}
          </span>
        ))}
      </span>
    </span>
  ));
}

const pad = (value: number) => String(value).padStart(2, "0");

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
        <Letters text={member.roleTitle} />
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
        <div className={`order-1 lg:col-span-7 ${mirrored ? "lg:order-1" : "lg:order-2"}`}>
          <p className="flex items-center gap-4 font-semibold text-ember" {...reveal("fade")}>
            <span className="tabular-nums">
              {pad(index + 1)} / {pad(total)}
            </span>
            <span aria-hidden="true" className="h-px w-10 bg-ember" />
            {member.role}
          </p>

          <h3 id={`spotlight-${member.slug}`} className="mt-4 text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.9]">
            <span className="sr-only">{member.name}</span>
            <span aria-hidden="true" className="block" {...revealStagger("letter", 45)}>
              <Letters text={member.name} />
            </span>
          </h3>
          <span aria-hidden="true" className="mt-6 block h-0.5 w-24 origin-left bg-ember" {...reveal("line", 450)} />

          <p className="mt-6 max-w-xl text-xl leading-relaxed text-bone/90" {...reveal("up", 550)}>
            {member.shortBio}
          </p>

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
