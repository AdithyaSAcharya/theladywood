import type { Metadata } from "next";
import { Suspense } from "react";
import { HideFooter } from "@/components/layout/HideFooter";
import { MemberProfile, MemberProfileSkeleton } from "@/components/features/members/MemberProfile";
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
    title: `${member.name} — ${member.roleTitle}`,
    description: `${member.name}, ${member.nickname} of The Ladywood (${member.roleTitle.toLowerCase()}). ${member.shortBio}`,
    path: `/band/${member.slug}`,
  });
}

/** A member's profile on one screen, phone or laptop. */
export default function MemberPage({ params }: PageProps<"/band/[slug]">) {
  return (
    <article className="flex min-h-svh flex-col pt-[5.5rem] pb-4 sm:pt-24 sm:pb-6 tall:h-svh">
      <HideFooter />
      <Suspense fallback={<MemberProfileSkeleton />}>
        <MemberProfile params={params} />
      </Suspense>
    </article>
  );
}
