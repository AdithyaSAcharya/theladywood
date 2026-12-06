import { EmbedPlayer } from "@/components/features/music/EmbedPlayer";
import { Icon } from "@/components/ui/Icon";
import { reveal } from "@/lib/motion/reveal";
import type { Release } from "@/types/content";

interface ReleaseCardProps {
  release: Release;
  headingLevel?: "h2" | "h3";
}

export function ReleaseCard({ release, headingLevel: Heading = "h3" }: ReleaseCardProps) {
  return (
    <article className="grid gap-8 border-b border-line py-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
      <div {...reveal("clip")}>
        <EmbedPlayer
          source={release.embed}
          title={release.title}
          poster={release.cover}
          posterAlt={release.coverAlt}
          shape="square"
        />
      </div>

      <div className="flex flex-col" {...reveal("up", 150)}>
        <p className="font-semibold text-ember">
          {release.type} · {release.year}
        </p>
        <Heading className="mt-2 text-6xl sm:text-7xl">{release.title}</Heading>
        <p className="mt-5 max-w-xl text-lg text-bone/85">{release.description}</p>

        {release.tracks.length > 1 && (
          <ol className="mt-6 max-w-md columns-1 text-bone/85 sm:columns-2">
            {release.tracks.map((track, index) => (
              <li key={track} className="flex break-inside-avoid gap-3 border-b border-line py-2">
                <span className="w-5 text-bone-dim tabular-nums">{index + 1}</span>
                {track}
              </li>
            ))}
          </ol>
        )}

        <ul className="mt-auto flex flex-wrap gap-2 pt-8">
          {release.links.map((link) => (
            <li key={link.platform}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 border border-line px-4 font-medium transition-colors hover:border-ember hover:text-ember"
              >
                <Icon name={link.platform} size={18} />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
