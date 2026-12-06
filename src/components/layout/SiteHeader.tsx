import Link from "next/link";
import { MAIN_NAV, SITE_CONFIG } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/LogoMark";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { MainNav } from "@/components/layout/MainNav";

export function SiteHeader() {
  return (
    <HeaderShell>
      <Container className="flex h-18 items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-3 font-display text-3xl font-black tracking-tight uppercase transition-colors hover:text-ember"
          aria-label={`${SITE_CONFIG.name} — home`}
        >
          <LogoMark className="h-9 w-auto shrink-0 transition-[rotate,scale] duration-500 ease-(--ease-out-expo) group-hover:scale-110 group-hover:-rotate-6" />
          <span>
            The Ladywood<span className="inline-block origin-bottom text-ember group-hover:animate-dot-hop">.</span>
          </span>
        </Link>
        <MainNav items={MAIN_NAV} />
      </Container>
    </HeaderShell>
  );
}
