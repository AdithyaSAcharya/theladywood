import type { EmbedSource } from "@/types/content";

const PLACEHOLDER = "REPLACE_ME";

export const EMBED_PROVIDER_LABEL: Record<EmbedSource["provider"], string> = {
  spotify: "Spotify",
  soundcloud: "SoundCloud",
  youtube: "YouTube",
};

/** False while the content still holds the placeholder ID. */
export function isEmbedConfigured(source: EmbedSource): boolean {
  const value = source.provider === "soundcloud" ? source.url : source.id;
  return value.trim() !== "" && value !== PLACEHOLDER;
}

/** Player URL for an iframe. Only call it for a configured source. */
export function embedSrc(source: EmbedSource): string {
  switch (source.provider) {
    case "spotify":
      return `https://open.spotify.com/embed/${source.kind}/${encodeURIComponent(source.id)}?utm_source=generator&theme=0`;
    case "soundcloud": {
      const params = new URLSearchParams({
        url: source.url,
        color: "#ff5b3a",
        auto_play: "true",
        visual: "true",
      });
      return `https://w.soundcloud.com/player/?${params.toString()}`;
    }
    case "youtube":
      return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(source.id)}?autoplay=1&rel=0`;
  }
}
