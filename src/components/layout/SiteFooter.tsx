import Link from "next/link";
import { MAIN_NAV, PHONE_HREF, SITE_CONFIG, SOCIAL_LINKS, whatsappHref } from "@/config/site";
import { FooterWordmark } from "@/components/layout/FooterWordmark";
import { Container } from "@/components/ui/Container";
import { BackToTop } from "@/components/ui/BackToTop";
import { Icon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/LogoMark";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function SiteFooter() {
  const whatsapp = whatsappHref();
  return (
    <footer className="border-t border-line bg-pine-deep pt-16 pb-28 sm:pb-16">
      <Container>
        <FooterWordmark />

        <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <LogoMark className="mb-5 h-14 w-auto text-ember" />
            <p className="max-w-sm text-bone/80">
              {SITE_CONFIG.tagline} Available for festivals, venues, weddings and private events.
            </p>
            <div className="mt-6">
              <SocialLinks links={SOCIAL_LINKS} owner={SITE_CONFIG.name} size="sm" />
            </div>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-4 font-sans text-sm font-semibold tracking-normal text-ember normal-case">Explore</h2>
            <ul className="grid grid-cols-2 gap-y-2 md:grid-cols-1">
              {MAIN_NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-ember">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 font-sans text-sm font-semibold tracking-normal text-ember normal-case">Bookings</h2>
            <ul className="space-y-3">
              <li>
                <Link href="/contact" className="inline-flex items-center gap-2 hover:text-ember">
                  <Icon name="arrow-right" size={18} />
                  Booking enquiry
                </Link>
              </li>
              {SITE_CONFIG.email && (
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2 break-all hover:text-ember"
                  >
                    <Icon name="mail" size={18} className="shrink-0" />
                    {SITE_CONFIG.email}
                  </a>
                </li>
              )}
              {PHONE_HREF && (
                <li>
                  <a href={PHONE_HREF} className="inline-flex items-center gap-2 hover:text-ember">
                    <Icon name="phone" size={18} />
                    {SITE_CONFIG.contactNumber}
                  </a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-ember"
                  >
                    <Icon name="whatsapp" size={18} />
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-bone-dim">
          <p>© {SITE_CONFIG.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link href="/contact" className="hover:text-ember">
              Press and booking enquiries
            </Link>
            <BackToTop />
          </div>
        </div>
      </Container>
    </footer>
  );
}
