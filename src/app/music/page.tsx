import liveImage from "@/assets/images/shows/2026-08-matecia-2.jpg";
import soundcloudPoster from "@/assets/images/music/soundcloud-poster.jpg";
import { EmbedPlayer } from "@/components/features/music/EmbedPlayer";
import { ReleaseCard } from "@/components/features/music/ReleaseCard";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/config/site";
import { RELEASES, SOUNDCLOUD_EMBED, VIDEOS } from "@/content/music";
import { pageMetadata } from "@/lib/metadata";
import { reveal, revealStagger } from "@/lib/motion/reveal";

export const metadata = pageMetadata({
  title: "Music and videos",
  description:
    "Listen to The Ladywood on Spotify and SoundCloud and watch our music videos and live sessions on YouTube.",
  path: "/music",
});

export default function MusicPage() {
  return (
    <>
      <PageHero
        label="Music and videos"
        title="Turn it up"
        intro="Our records, live sessions and music videos, all in one place. Press play, or follow us on your favourite platform."
        image={liveImage}
      />

      <section aria-labelledby="releases-title" className="py-20 sm:py-28">
        <Container>
          <SectionHeading
            id="releases-title"
            label="Discography"
            title="Releases"
            action={
              <SocialLinks
                links={SOCIAL_LINKS.filter((link) => link.platform === "spotify" || link.platform === "soundcloud")}
                owner={SITE_CONFIG.name}
              />
            }
          />
          {RELEASES.map((release) => (
            <ReleaseCard key={release.slug} release={release} />
          ))}
        </Container>
      </section>

      <section aria-labelledby="videos-title" className="bg-pine-deep py-20 sm:py-28">
        <Container>
          <SectionHeading id="videos-title" label="Watch" title="Videos" />
          <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3" {...revealStagger()}>
            {VIDEOS.map((video) => (
              <li key={video.id}>
                <EmbedPlayer
                  source={video.embed}
                  title={video.title}
                  poster={video.poster}
                  posterAlt={video.posterAlt}
                />
                <h3 className="mt-4 text-3xl">{video.title}</h3>
                <p className="mt-1 text-bone/80">{video.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="soundcloud-title" className="py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
          <div>
            <p className="mb-3 font-semibold text-ember" {...reveal("fade")}>
              SoundCloud
            </p>
            <h2 id="soundcloud-title" className="overflow-hidden pb-1 text-6xl sm:text-7xl">
              <span className="block" {...reveal("rise", 80)}>
                Demos and live cuts
              </span>
            </h2>
            <p className="mt-5 text-lg text-bone/85" {...reveal("up", 150)}>
              Rough mixes, rehearsal-room recordings and live takes that never made a record. New uploads land here
              first.
            </p>
          </div>
          <div {...reveal("clip", 100)}>
            <EmbedPlayer
              source={SOUNDCLOUD_EMBED}
              title="The Ladywood"
              poster={soundcloudPoster}
              posterAlt="The Ladywood artwork: a pale moon over a dark forest"
            />
          </div>
        </Container>
      </section>
    </>
  );
}
