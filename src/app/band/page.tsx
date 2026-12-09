import bandMembers from "@/assets/images/band-members.jpg";
import { BookingCta } from "@/components/features/contact/BookingCta";
import { MemberCard } from "@/components/features/members/MemberCard";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { MEMBERS } from "@/content/members";
import { pageMetadata } from "@/lib/metadata";
import { revealStagger } from "@/lib/motion/reveal";

export const metadata = pageMetadata({
  title: "Band members",
  description:
    "Meet the members of The Ladywood: who plays what, where they come from, and how to follow each of them.",
  path: "/band",
});

export default function BandPage() {
  return (
    <>
      <PageHero
        label="The band"
        title="Meet the members"
        intro="Four players, one sound. Tap a member to read their story, see what they play and follow them."
        image={bandMembers}
        imageAlt="The four members of The Ladywood on stage, flashing peace signs and a thumbs-up"
      />
      <section aria-label="Band members" className="py-20 sm:py-28">
        <Container>
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4" {...revealStagger()}>
            {MEMBERS.map((member, index) => (
              <li key={member.slug}>
                <MemberCard member={member} priority={index < 2} />
                <p className="mt-3 text-bone/80">{member.shortBio}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <BookingCta />
    </>
  );
}
