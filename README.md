# The Ladywood — official website

The band's website: homepage, band story, member profiles, shows, music and videos, photo gallery, testimonials, and a booking form that emails the band. There is also a WhatsApp button on every page once the band's number is set.

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript (strict) and Tailwind CSS 4.

## Run it

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script              | What it does                     |
| ------------------- | -------------------------------- |
| `npm run dev`       | Development server               |
| `npm run build`     | Production build                 |
| `npm start`         | Serve the production build       |
| `npm run lint`      | ESLint (`next/core-web-vitals`)  |
| `npm run typecheck` | TypeScript, no emit              |
| `npm run format`    | Prettier (with Tailwind sorting) |

## Pages

| Route          | Content                                                                                                        |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| `/`            | Hero, next show, intro and stats, upcoming shows, latest release, photos, testimonials, booking call to action |
| `/about`       | Story, genre and sound, milestones, achievements, vision, line-up                                              |
| `/band`        | All members                                                                                                    |
| `/band/[slug]` | One member: photo, role, instruments, bio, influences, social links                                            |
| `/shows`       | Upcoming shows (venue, city, times, tickets, map) and past shows                                               |
| `/music`       | Releases with Spotify players, YouTube videos, SoundCloud                                                      |
| `/gallery`     | Live, photoshoot and promo photos with filters and a full-screen viewer                                        |
| `/contact`     | Booking enquiry form, WhatsApp, email, phone, socials                                                          |

SEO: per-page titles, descriptions and canonical URLs, `sitemap.xml`, `robots.txt`, a generated social share image, and schema.org data (`MusicGroup`, `Person`, `MusicEvent`).

## Editing content

All words, dates and pictures live in a few files, so updating the site never means touching components.

| What                                                  | Where                         |
| ----------------------------------------------------- | ----------------------------- |
| Band name, email, socials, time zone                  | `src/config/site.ts`          |
| Intro, story, stats, milestones, achievements, vision | `src/content/band.ts`         |
| Members                                               | `src/content/members.ts`      |
| Shows                                                 | `src/content/shows.ts`        |
| Releases, videos, SoundCloud                          | `src/content/music.ts`        |
| Gallery                                               | `src/content/gallery.ts`      |
| Testimonials                                          | `src/content/testimonials.ts` |
| Enquiry types and budget ranges                       | `src/constants/enquiry.ts`    |
| Photos                                                | `src/assets/images/`          |

- **Shows** use local dates (`"2027-01-16"`) in the time zone set in `site.ts`. Past shows move to "Past shows" on their own; the schedule refreshes hourly, so no redeploy is needed.
- **Photos** are imported in the content files, which gives blurred placeholders and optimised sizes automatically. Replace a file with the same name, or add a new one and import it. Write a real description in `alt`.
- **Players** load only when a visitor presses play, which keeps pages fast. Replace each `REPLACE_ME` in `src/content/music.ts` with the Spotify album or track ID, the YouTube video ID, or the SoundCloud URL. Until then the poster says the player will appear once the link is added.

## Booking emails

The form posts to `/api/contact`, which validates every field again on the server, ignores bots through a hidden honeypot field, and sends the enquiry through [Resend](https://resend.com). Replying to the email replies to the person who sent it.

Set in your hosting environment:

- `RESEND_API_KEY` — from Resend
- `CONTACT_FROM_EMAIL` — a sender on a domain verified in Resend, e.g. `The Ladywood <website@theladywood.com>`
- `CONTACT_TO_EMAIL` — where enquiries go (comma-separate several)
- `NEXT_PUBLIC_SITE_URL` — the live URL, used for canonical links and the sitemap
- `NEXT_PUBLIC_CONTACT_NUMBER` — the band's number with country code; shows the phone link and WhatsApp buttons

Without the Resend settings, development logs enquiries to the terminal, and production shows the visitor a message with the email address (and the WhatsApp link, if a number is set) instead.

## Before launch

- [ ] Replace every placeholder in `src/config/site.ts`: email, social links, site URL
- [ ] Set `NEXT_PUBLIC_CONTACT_NUMBER` (e.g. `+91 98123 45678`): the phone link and every WhatsApp button stay hidden until it is set
- [ ] Replace the sample band story, members, shows and releases in `src/content/`
- [ ] Replace the placeholder artwork in `src/assets/images/` with real photography
- [ ] Replace the sample testimonials with real quotes, used with permission
- [ ] Add the Spotify, YouTube and SoundCloud IDs in `src/content/music.ts`
- [ ] Set the environment variables above and send a test enquiry
- [ ] Submit `https://<your-domain>/sitemap.xml` in Google Search Console

## Deploy

Vercel is the reference target: import the repository, add the environment variables, and deploy. Any host that runs `next start` works too.

## Project layout

```
src/
  app/                 routes, metadata files, API route
  components/
    ui/                small building blocks (buttons, icons, headings)
    layout/            header, navigation, footer, WhatsApp button
    features/          sections grouped by area (home, shows, music, gallery, contact, members)
  config/              site settings
  constants/           form options and limits
  content/             all editable copy and data
  lib/                 dates, shows, embeds, validation, email, structured data
  types/               shared types
  assets/images/       photos imported by the content files
```
