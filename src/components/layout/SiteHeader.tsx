import Link from "next/link";
import { MAIN_NAV, SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { SampleNotice } from "@/components/ui/SampleNotice";
import { MainNav } from "@/components/layout/MainNav";

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <SampleNotice />
      <div className="relative border-b border-line bg-pine/85 backdrop-blur-md">
        <Container className="flex h-18 items-center justify-between">
          <Link
            href="/"
            className="font-display text-3xl font-black tracking-tight uppercase transition-colors hover:text-ember"
            aria-label={`${SITE_CONFIG.name} — home`}
          >
            The Ladywood<span className="text-ember">.</span>
          </Link>
          <MainNav items={MAIN_NAV} />
        </Container>
      </div>
    </header>
  );
}
