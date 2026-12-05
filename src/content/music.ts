import type { EmbedSource, Release, Video } from "@/types/content";
import ember from "@/assets/images/music/cover-ember.jpg";
import lanterns from "@/assets/images/music/cover-lanterns.jpg";
import quietHours from "@/assets/images/music/cover-quiet-hours.jpg";
import video1 from "@/assets/images/videos/video-1.jpg";
import video2 from "@/assets/images/videos/video-2.jpg";
import video3 from "@/assets/images/videos/video-3.jpg";

// Sample content. To connect the players, replace each "REPLACE_ME" with the
// real ID: the part after /album/ or /track/ in a Spotify link, the full
// SoundCloud track or playlist URL, or the 11-character YouTube video ID.

export const RELEASES: Release[] = [
  {
    slug: "quiet-hours",
    title: "Quiet Hours",
    type: "Album",
    year: 2025,
    cover: quietHours,
    coverAlt: "Quiet Hours album cover: a peach moon over a black forest on violet",
    description:
      "Our debut album: ten songs about leaving home, coming back and the long drives in between. Recorded over three weeks with the band playing live in one room.",
    tracks: ["Quiet Hours", "Northbound", "Paper Lanterns", "Salt & Smoke", "Long Way Round"],
    embed: { provider: "spotify", kind: "album", id: "REPLACE_ME" },
    links: [
      { platform: "spotify", label: "Spotify", href: "https://open.spotify.com/" },
      { platform: "apple-music", label: "Apple Music", href: "https://music.apple.com/" },
      { platform: "youtube", label: "YouTube Music", href: "https://music.youtube.com/" },
    ],
  },
  {
    slug: "lanterns",
    title: "Lanterns",
    type: "EP",
    year: 2022,
    cover: lanterns,
    coverAlt: "Lanterns EP cover: a dark green sun behind red pine trees on cream",
    description: "Five songs recorded live to tape over one long weekend.",
    tracks: ["Lanterns", "Monsoon Letters", "Wildfire", "Undertow", "Home by Morning"],
    embed: { provider: "spotify", kind: "album", id: "REPLACE_ME" },
    links: [
      { platform: "spotify", label: "Spotify", href: "https://open.spotify.com/" },
      { platform: "apple-music", label: "Apple Music", href: "https://music.apple.com/" },
    ],
  },
  {
    slug: "ember",
    title: "Ember",
    type: "Single",
    year: 2020,
    cover: ember,
    coverAlt: "Ember single cover: a red sun setting behind black pine trees",
    description: "The first song we ever wrote together, and still the last song of every set.",
    tracks: ["Ember"],
    embed: { provider: "spotify", kind: "track", id: "REPLACE_ME" },
    links: [
      { platform: "spotify", label: "Spotify", href: "https://open.spotify.com/" },
      { platform: "soundcloud", label: "SoundCloud", href: "https://soundcloud.com/" },
    ],
  },
];

export const SOUNDCLOUD_EMBED: EmbedSource = {
  provider: "soundcloud",
  url: "REPLACE_ME",
};

export const VIDEOS: Video[] = [
  {
    id: "northbound",
    title: "Northbound — official video",
    description: "Shot over two nights on the Konkan coast.",
    poster: video1,
    posterAlt: "Still from the Northbound video: the band on stage under red lights",
    embed: { provider: "youtube", id: "REPLACE_ME" },
  },
  {
    id: "live-foundry",
    title: "Live at The Foundry Hall",
    description: "Full set from our sold-out album launch.",
    poster: video2,
    posterAlt: "Still from the live video: two members on stage under blue and violet beams",
    embed: { provider: "youtube", id: "REPLACE_ME" },
  },
  {
    id: "paper-lanterns-session",
    title: "Paper Lanterns — studio session",
    description: "One take, one room, four microphones.",
    poster: video3,
    posterAlt: "Still from the studio session: the band together in warm light",
    embed: { provider: "youtube", id: "REPLACE_ME" },
  },
];
