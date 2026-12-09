import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { MemberTabs } from "@/components/features/members/MemberTabs";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SplitText } from "@/components/ui/SplitText";
import { MEMBERS, getMember } from "@/content/members";
import { reveal, revealStagger } from "@/lib/motion/reveal";
import { personJsonLd } from "@/lib/structured-data";

interface MemberProfileProps {
  params: Promise<{ slug: string }>;
}

/*
  One screen, like a page of the band profile. Phones: a small portrait beside
  the name, the tabs below. Laptops: a full-height portrait on the left,
  as wide as a 4:5 portrait of the available height.
*/
const GRID =
  "grid min-h-0 flex-1 grid-cols-[6.5rem_minmax(0,1fr)] max-sm:short:grid-cols-[5.25rem_minmax(0,1fr)] tall:grid-rows-[auto_minmax(0,1fr)_auto] gap-x-4 gap-y-5 short:gap-y-3 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-x-6 lg:grid-cols-[min(calc((100svh_-_8.5rem)*0.8),42%)_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-6 xl:gap-x-16";

const pad = (value: number) => String(value).padStart(2, "0");

/** Reads the route param itself, so the page around it stays in the shared App Shell. */
export async function MemberProfile({ params }: MemberProfileProps) {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) notFound();

  const index = MEMBERS.indexOf(member);
  const previous = MEMBERS[(index - 1 + MEMBERS.length) % MEMBERS.length];
  const next = MEMBERS[(index + 1) % MEMBERS.length];

  return (
    <Container className={GRID}>
      {/* Portrait: beside the name on phones, the whole left column on laptops. */}
      <div className="relative col-start-1 row-start-1 self-start lg:row-span-3 lg:h-full lg:self-stretch">
        <ViewTransition name={`member-photo-${member.slug}`} share="morph" default="none">
          <div className="relative aspect-4/5 overflow-hidden bg-pine-soft lg:aspect-auto lg:h-full">
            <Image
              src={member.image}
              alt={member.imageAlt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 1024px) 38vw, 8.5rem"
              className="object-cover"
            />
          </div>
        </ViewTransition>
        {member.photoCredit && (
          <p className="absolute inset-x-0 bottom-0 hidden bg-linear-to-t from-pine-deep/90 to-transparent px-4 pt-10 pb-3 text-sm text-bone/80 lg:block">
            Photo: {member.photoCredit}
          </p>
        )}
      </div>

      <header className="@container col-start-2 row-start-1 self-end lg:self-start">
        <p
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-semibold text-ember sm:text-base"
          {...reveal("fade")}
        >
          <span className="tabular-nums">
            {pad(index + 1)} / {pad(MEMBERS.length)}
          </span>
          <span aria-hidden="true" className="h-px w-8 bg-ember" />
          {member.nickname}
        </p>
        <h1
          className="mt-2 text-[clamp(1.6rem,min(13.5cqi,10svh),7rem)] leading-[0.9] lg:mt-3"
          {...revealStagger("word", 90)}
        >
          <SplitText mask text={member.name} />
        </h1>
        <p className="mt-2 text-sm text-bone-dim sm:text-base lg:mt-4 lg:text-lg" {...reveal("fade", 300)}>
          <span className="font-semibold text-bone">{member.roleTitle}</span> · {member.vibe}
        </p>
      </header>

      <div className="@container relative col-span-2 row-start-2 min-h-0 lg:col-span-1 lg:col-start-2">
        {/* Her role in giant outlined letters, filling the space under a short section. */}
        <p
          aria-hidden="true"
          className="text-outline pointer-events-none absolute right-0 bottom-0 font-display text-[22cqi] leading-[0.8] font-black whitespace-nowrap uppercase opacity-40 select-none lg:opacity-70"
          {...revealStagger("letter", 50)}
        >
          <SplitText by="letter" text={member.roleTitle} />
        </p>
        <MemberTabs
          slug={member.slug}
          bio={member.bio}
          instruments={member.instruments}
          keyFact={member.keyFact}
          photoCredit={member.photoCredit}
          highlights={member.highlights}
        />
      </div>

      <nav
        aria-label="Band members"
        className="col-span-2 row-start-3 flex items-center justify-between gap-4 border-t border-line pt-3 lg:col-span-1 lg:col-start-2"
      >
        <Link
          href={`/band/${previous.slug}`}
          className="group flex min-h-11 min-w-0 items-center gap-2 hover:text-ember"
          aria-label={`Previous member: ${previous.name}`}
        >
          <Icon name="chevron-left" size={20} className="shrink-0 transition-transform group-hover:-translate-x-1" />
          <span className="truncate font-display text-lg font-bold uppercase sm:text-xl">{previous.shortName}</span>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/band"
            className="hidden min-h-11 items-center text-sm font-medium text-bone-dim hover:text-ember sm:flex"
          >
            All members
          </Link>
          {member.socials.length > 0 && <SocialLinks links={member.socials} owner={member.name} size="sm" />}
        </div>

        <Link
          href={`/band/${next.slug}`}
          className="group flex min-h-11 min-w-0 items-center justify-end gap-2 hover:text-ember"
          aria-label={`Next member: ${next.name}`}
        >
          <span className="truncate font-display text-lg font-bold uppercase sm:text-xl">{next.shortName}</span>
          <Icon name="chevron-right" size={20} className="shrink-0 transition-transform group-hover:translate-x-1" />
        </Link>
      </nav>

      <JsonLd data={personJsonLd(member)} />
    </Container>
  );
}

/** Same footprint as the profile, so nothing jumps when it arrives. */
export function MemberProfileSkeleton() {
  return (
    <Container aria-hidden="true" className={`${GRID} animate-pulse`}>
      <div className="col-start-1 row-start-1 aspect-4/5 bg-bone/10 lg:row-span-3 lg:aspect-auto lg:h-full" />
      <div className="col-start-2 row-start-1 space-y-3 self-end lg:self-start">
        <div className="h-4 w-24 bg-bone/10" />
        <div className="h-12 w-3/4 bg-bone/10 lg:h-24" />
      </div>
      <div className="col-span-2 row-start-2 bg-bone/5 lg:col-span-1 lg:col-start-2" />
    </Container>
  );
}
