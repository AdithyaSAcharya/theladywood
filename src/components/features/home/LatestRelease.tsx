import { ReleaseCard } from "@/components/features/music/ReleaseCard";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RELEASES } from "@/content/music";

export function LatestRelease() {
  const [latest] = RELEASES;
  if (!latest) return null;

  return (
    <section aria-labelledby="release-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="release-title"
          label="Listen"
          title="Latest release"
          action={
            <ButtonLink href="/music" variant="ghost" icon="arrow-right">
              Music and videos
            </ButtonLink>
          }
        />
        <ReleaseCard release={latest} />
      </Container>
    </section>
  );
}
