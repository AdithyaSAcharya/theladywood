import { MemberSpotlight } from "@/components/features/members/MemberSpotlight";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MEMBERS } from "@/content/members";

/** The homepage introduction to each member, one spotlight per scroll. */
export function LineUp() {
  return (
    <section aria-labelledby="lineup-title" className="pt-20 sm:pt-28">
      <Container>
        <SectionHeading id="lineup-title" label="The line-up" title="Four women, one sound" />
      </Container>
      {MEMBERS.map((member, index) => (
        <MemberSpotlight key={member.slug} member={member} index={index} total={MEMBERS.length} />
      ))}
    </section>
  );
}
