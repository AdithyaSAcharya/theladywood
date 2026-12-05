import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MemberProfile, MemberProfileSkeleton } from "@/components/features/members/MemberProfile";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { MEMBERS, getMember } from "@/content/members";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return MEMBERS.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: PageProps<"/band/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const member = getMember(slug);
  if (!member) return { title: "Member not found", robots: { index: false } };
  return pageMetadata({
    title: `${member.name} — ${member.role}`,
    description: `${member.name} plays ${member.instruments.join(", ").toLowerCase()} in The Ladywood. ${member.shortBio}`,
    path: `/band/${member.slug}`,
  });
}

export default function MemberPage({ params }: PageProps<"/band/[slug]">) {
  return (
    <article className="pt-32 sm:pt-40">
      <Container>
        <Link
          href="/band"
          className="mb-10 inline-flex min-h-11 items-center gap-2 font-medium text-bone-dim hover:text-ember"
        >
          <Icon name="chevron-left" size={18} /> All members
        </Link>
      </Container>
      <Suspense fallback={<MemberProfileSkeleton />}>
        <MemberProfile params={params} />
      </Suspense>
    </article>
  );
}
