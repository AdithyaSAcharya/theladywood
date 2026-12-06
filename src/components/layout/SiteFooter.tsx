import Link from "next/link";
import { MAIN_NAV, SITE_CONFIG, SOCIAL_LINKS, whatsappHref } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { reveal } from "@/lib/motion/reveal";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-pine-deep pt-16 pb-28 sm:pb-16">
      <Container>
        <p
          aria-hidden="true"
          className="overflow-hidden font-display text-[clamp(4rem,17vw,15rem)] leading-[0.8] font-black text-bone/10 uppercase select-none"
        >
          <span className="block" {...reveal("rise")}>
            Ladywood
          </span>
        </p>

        <div className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="max-w-sm text-bone/80">
              Original indie rock and folk from {SITE_CONFIG.homeCity}. Available for festivals, venues, weddings and
              private events.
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
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 break-all hover:text-ember"
                >
                  <Icon name="mail" size={18} className="shrink-0" />
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li>
                <a href={SITE_CONFIG.phoneHref} className="inline-flex items-center gap-2 hover:text-ember">
                  <Icon name="phone" size={18} />
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={whatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-ember"
                >
                  <Icon name="whatsapp" size={18} />
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm text-bone-dim">
          <p>© {SITE_CONFIG.name}. All rights reserved.</p>
          <Link href="/contact" className="hover:text-ember">
            Press and booking enquiries
          </Link>
        </div>
      </Container>
    </footer>
  );
}
