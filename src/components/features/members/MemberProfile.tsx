import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { MEMBERS, getMember } from "@/content/members";
import { reveal } from "@/lib/motion/reveal";
import { personJsonLd } from "@/lib/structured-data";

interface MemberProfileProps {
  params: Promise<{ slug: string }>;
}

/** Reads the route param itself, so the page around it stays in the shared App Shell. */
export async function MemberProfile({ params }: MemberProfileProps) {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) notFound();

  const others = MEMBERS.filter((other) => other.slug !== member.slug);
  const facts = [
    { label: "Hometown", value: member.hometown },
    { label: "In the band since", value: member.joined?.toString() },
    { label: "Influences", value: member.influences?.join(", ") },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value));

  return (
    <>
      <Container className="grid gap-12 pb-20 sm:pb-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <ViewTransition name={`member-photo-${member.slug}`} share="morph" default="none">
            <div className="relative aspect-4/5 overflow-hidden">
              <Image
                src={member.image}
                alt={member.imageAlt}
                fill
                priority
                placeholder="blur"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </ViewTransition>
          {member.photoCredit && <p className="mt-3 text-sm text-bone-dim">Photo: {member.photoCredit}</p>}
        </div>

        <div>
          <p className="animate-fade-in font-semibold text-ember anim-delay-100">{member.role}</p>
          <h1 className="mt-2 overflow-hidden pb-[0.04em] text-[clamp(3.5rem,9vw,7.5rem)]">
            <span className="block animate-rise anim-delay-150">{member.name}</span>
          </h1>

          <ul className="mt-6 flex animate-fade-up flex-wrap gap-2 anim-delay-300" aria-label="Instruments">
            {member.instruments.map((instrument) => (
              <li
                key={instrument}
                className="border-2 border-line px-3 py-1.5 font-display text-lg font-bold uppercase"
              >
                {instrument}
              </li>
            ))}
          </ul>

          <div className="mt-8 animate-fade-up space-y-5 text-lg leading-relaxed text-bone/90 anim-delay-400">
            {member.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </div>

          {facts.length > 0 && (
            <dl className="mt-10 grid gap-px bg-line sm:grid-cols-3" {...reveal("up")}>
              {facts.map((fact) => (
                <div key={fact.label} className="bg-pine py-4 pr-4">
                  <dt className="text-sm text-bone-dim">{fact.label}</dt>
                  <dd className="mt-1 text-lg font-semibold">{fact.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {member.socials.length > 0 && (
            <div className="mt-10" {...reveal("up", 100)}>
              <h2 className="mb-4 font-sans text-base font-semibold tracking-normal normal-case">
                Follow {member.shortName}
              </h2>
              <SocialLinks links={member.socials} owner={member.name} />
            </div>
          )}
        </div>
      </Container>

      <nav aria-label="Other members" className="border-t border-line bg-pine-deep py-12">
        <Container>
          <p className="mb-4 font-semibold text-ember">More of the band</p>
          <ul className="grid gap-px bg-line sm:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/band/${other.slug}`}
                  className="group flex items-center justify-between gap-4 bg-pine-deep py-4 pr-4 hover:text-ember"
                >
                  <span>
                    <span className="block font-display text-3xl font-extrabold uppercase">{other.name}</span>
                    <span className="text-sm text-bone-dim">{other.role}</span>
                  </span>
                  <Icon
                    name="arrow-right"
                    size={22}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <JsonLd data={personJsonLd(member)} />
    </>
  );
}

/** Same footprint as the profile, so nothing jumps when it arrives. */
export function MemberProfileSkeleton() {
  return (
    <Container
      aria-hidden="true"
      className="grid animate-pulse gap-12 pb-20 sm:pb-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16"
    >
      <div className="aspect-4/5 bg-bone/10" />
      <div className="space-y-5">
        <div className="h-5 w-24 bg-bone/10" />
        <div className="h-28 w-3/4 bg-bone/10" />
        <div className="h-32 bg-bone/10" />
      </div>
    </Container>
  );
}
