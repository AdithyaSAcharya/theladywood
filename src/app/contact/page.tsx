import { ContactForm } from "@/components/features/contact/ContactForm";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { CopyButton } from "@/components/ui/CopyButton";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { PHONE_HREF, SITE_CONFIG, SOCIAL_LINKS, whatsappHref } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import { reveal, revealStagger } from "@/lib/motion/reveal";

export const metadata = pageMetadata({
  title: "Contact and bookings",
  description:
    "Book The Ladywood for your festival, venue, wedding, corporate or private event. Send an enquiry or message us on Instagram.",
  path: "/contact",
});

const WHAT_HELPS = [
  "Your event date and city",
  "The kind of event and roughly how many guests",
  "How long you'd like us to play",
  "Whether the venue has sound and lights",
];

const INSTAGRAM_HREF = SOCIAL_LINKS.find((link) => link.platform === "instagram")?.href ?? null;

export default function ContactPage() {
  const whatsapp = whatsappHref();
  return (
    <>
      <PageHero
        label="Contact and bookings"
        title="Let's make some noise"
        intro="Tell us about your event and we'll come back with availability and a quote."
      />

      <section aria-label="Enquiry form and contact details" className="py-16 sm:py-24">
        <Container className="grid gap-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-20">
          <div {...reveal("up")}>
            <h2 className="mb-8 text-5xl sm:text-6xl">Booking enquiry</h2>
            {SITE_CONFIG.email ? (
              <ContactForm email={SITE_CONFIG.email} />
            ) : (
              <p className="max-w-xl text-lg text-bone/85">
                Our booking email is on its way. Until then, message us
                {INSTAGRAM_HREF && (
                  <>
                    {" "}
                    on{" "}
                    <a
                      href={INSTAGRAM_HREF}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline"
                    >
                      Instagram
                    </a>
                  </>
                )}{" "}
                with your event date, city and a few details.
              </p>
            )}
          </div>

          <aside className="space-y-10 lg:pt-4" {...revealStagger()}>
            {whatsapp && (
              <div className="bg-pine-deep p-7">
                <h2 className="text-4xl">Faster on WhatsApp</h2>
                <p className="mt-3 text-bone/85">Quick question or a date that&apos;s close? Message us directly.</p>
                <ButtonLink href={whatsapp} variant="whatsapp" icon="whatsapp" className="mt-6 w-full">
                  Chat on WhatsApp
                </ButtonLink>
              </div>
            )}

            {(SITE_CONFIG.email || PHONE_HREF) && (
              <div>
                <h2 className="mb-4 font-sans text-base font-semibold tracking-normal text-ember normal-case">
                  Direct contact
                </h2>
                <ul className="space-y-3 text-lg">
                  {SITE_CONFIG.email && (
                    <li className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="inline-flex items-center gap-3 break-all hover:text-ember"
                      >
                        <Icon name="mail" className="shrink-0" />
                        {SITE_CONFIG.email}
                      </a>
                      <CopyButton value={SITE_CONFIG.email} label="email address" />
                    </li>
                  )}
                  {PHONE_HREF && (
                    <li>
                      <a href={PHONE_HREF} className="inline-flex items-center gap-3 hover:text-ember">
                        <Icon name="phone" />
                        {SITE_CONFIG.contactNumber}
                      </a>
                    </li>
                  )}
                </ul>
              </div>
            )}

            <div>
              <h2 className="mb-4 font-sans text-base font-semibold tracking-normal text-ember normal-case">
                What helps us quote
              </h2>
              <ul className="space-y-2 text-bone/85">
                {WHAT_HELPS.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="text-ember">
                      ✺
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-4 font-sans text-base font-semibold tracking-normal text-ember normal-case">
                Message or follow us
              </h2>
              <SocialLinks links={SOCIAL_LINKS} owner={SITE_CONFIG.name} />
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
