import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Member } from "@/types/content";

interface MemberCardProps {
  member: Member;
  priority?: boolean;
}

export function MemberCard({ member, priority = false }: MemberCardProps) {
  return (
    <article className="group relative">
      <ViewTransition name={`member-photo-${member.slug}`} share="morph" default="none">
        <div className="relative aspect-4/5 overflow-hidden bg-pine-soft">
          <Image
            src={member.image}
            alt={member.imageAlt}
            fill
            placeholder="blur"
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-105"
          />
        </div>
      </ViewTransition>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="text-4xl lg:text-[clamp(1.75rem,2.6vw,2.25rem)]">
            <Link href={`/band/${member.slug}`} className="after:absolute after:inset-0 hover:text-ember">
              {member.name}
            </Link>
          </h3>
          <p className="mt-1 text-bone-dim">
            {member.roleTitle} · {member.nickname}
          </p>
        </div>
        <Icon
          name="arrow-up-right"
          size={28}
          className="mt-1 shrink-0 text-ember transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      </div>
    </article>
  );
}
