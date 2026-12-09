# The Ladywood — official website

The band's website: homepage, band story, member profiles, some of the band's shows in photos, testimonials, and a booking form that emails the band. There is also a WhatsApp button on every page once the band's number is set.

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

| Route          | Content                                                                                             |
| -------------- | --------------------------------------------------------------------------------------------------- |
| `/`            | Hero with the tagline, intro and stats, line-up, recent shows, testimonials, booking call to action |
| `/about`       | Story, genre and sound, instruments, achievements, line-up                                          |
| `/band`        | All members                                                                                         |
| `/band/[slug]` | One member: photo, role, instruments, bio, social links                                             |
| `/shows`       | Some of our shows: dates, place, presenter and photos with a full-screen viewer                     |
| `/contact`     | Booking enquiry form, Instagram, and email, phone and WhatsApp once they are set                    |

SEO: per-page titles, descriptions and canonical URLs, `sitemap.xml`, `robots.txt`, a generated social share image, and schema.org data (`MusicGroup`, `Person`, `MusicEvent`).

## Editing content

All words, dates and pictures live in a few files, so updating the site never means touching components.

| What                                      | Where                         |
| ----------------------------------------- | ----------------------------- |
| Band name, tagline, socials               | `src/config/site.ts`          |
| Intro, story, stats, achievements, vision | `src/content/band.ts`         |
| Members                                   | `src/content/members.ts`      |
| Shows and their photos                    | `src/content/shows.ts`        |
| Testimonials                              | `src/content/testimonials.ts` |
| Enquiry types                             | `src/constants/enquiry.ts`    |
| Photos                                    | `src/assets/images/`          |

- **Shows** are listed newest first. Each has its dates, place and photos; mark a private event `private: true` to leave it out of search data.
- **Photos** are imported in the content files, which gives blurred placeholders and optimised sizes automatically. Replace a file with the same name, or add a new one and import it. Write a real description in `alt`.

## Booking emails

The form posts to `/api/contact`, which validates every field again on the server, ignores bots through a hidden honeypot field, and sends the enquiry through [Resend](https://resend.com). Replying to the email replies to the person who sent it.

Set in your hosting environment:

- `RESEND_API_KEY` — from Resend
- `CONTACT_FROM_EMAIL` — a sender on a domain verified in Resend, e.g. `The Ladywood <website@your-domain>`
- `CONTACT_TO_EMAIL` — where enquiries go (comma-separate several); defaults to `NEXT_PUBLIC_CONTACT_EMAIL`
- `NEXT_PUBLIC_SITE_URL` — the live URL, used for canonical links and the sitemap; on Vercel it defaults to the project's production address
- `NEXT_PUBLIC_CONTACT_EMAIL` — the band's booking email; shown on the contact page and in the footer once set
- `NEXT_PUBLIC_CONTACT_NUMBER` — the band's number with country code; shows the phone link and WhatsApp buttons

Without the Resend settings, development logs enquiries to the terminal, and production shows the visitor a message pointing to Instagram (and to the email and WhatsApp, once they are set) instead.

## Before launch

- [ ] Set `NEXT_PUBLIC_CONTACT_EMAIL` to the band's booking email
- [ ] Set `NEXT_PUBLIC_CONTACT_NUMBER` (e.g. `+91 98123 45678`): the phone link and every WhatsApp button stay hidden until it is set
- [ ] Add the YouTube channel to `SOCIAL_LINKS` in `src/config/site.ts`
- [ ] Replace the sample testimonials with real quotes, used with permission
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
    features/          sections grouped by area (home, shows, contact, members, testimonials)
  config/              site settings
  constants/           form options and limits
  content/             all editable copy and data
  lib/                 dates, photo rows, validation, email, structured data
  types/               shared types
  assets/images/       photos imported by the content files
```
