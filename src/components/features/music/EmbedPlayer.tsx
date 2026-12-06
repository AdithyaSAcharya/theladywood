"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { EMBED_PROVIDER_LABEL, embedSrc, isEmbedConfigured } from "@/lib/embeds";
import type { EmbedSource } from "@/types/content";

interface EmbedPlayerProps {
  source: EmbedSource;
  title: string;
  poster: StaticImageData;
  posterAlt: string;
  /** Aspect of the poster and of the loaded player. */
  shape?: "video" | "square";
}

/**
 * Shows a poster until the visitor presses play, then loads the provider's
 * player. Third-party scripts and cookies stay off the page until asked for,
 * which keeps every page fast.
 */
export function EmbedPlayer({ source, title, poster, posterAlt, shape = "video" }: EmbedPlayerProps) {
  const [loaded, setLoaded] = useState(false);
  const provider = EMBED_PROVIDER_LABEL[source.provider];
  const configured = isEmbedConfigured(source);
  const aspect = shape === "video" ? "aspect-video" : "aspect-square";

  if (loaded && configured) {
    const isAudio = source.provider !== "youtube";
    return (
      <iframe
        src={embedSrc(source)}
        title={`${title} on ${provider}`}
        className={`w-full animate-fade-in border-0 bg-pine-deep ${isAudio ? "h-[352px]" : aspect}`}
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    );
  }

  return (
    <div className={`group relative ${aspect} overflow-hidden bg-pine-soft`}>
      <Image
        src={poster}
        alt={posterAlt}
        fill
        placeholder="blur"
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover transition-transform duration-[1.4s] ease-(--ease-out-expo) group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-linear-to-t from-pine-deep/85 via-transparent to-transparent" />
      {configured ? (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="absolute inset-0 flex items-end justify-start p-5 text-left"
          aria-label={`Play ${title} on ${provider}`}
        >
          <span className="inline-flex items-center gap-3 bg-ember py-3 pr-5 pl-4 font-display text-lg font-extrabold text-pine-deep uppercase transition-colors group-hover:animate-pulse-ring group-hover:bg-bone">
            <Icon name="play" size={22} />
            Play on {provider}
          </span>
        </button>
      ) : (
        <p className="absolute inset-x-0 bottom-0 p-5 text-sm text-bone/85">
          The {provider} player appears here once the link is added.
        </p>
      )}
    </div>
  );
}
