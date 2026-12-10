import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/LogoMark";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center pt-32 pb-20">
      <Container>
        <LogoMark className="mb-8 h-16 w-auto text-bone/80" />
        <p className="font-semibold text-ember">404</p>
        <h1 className="mt-3 text-[clamp(3.5rem,12vw,10rem)]">Wrong venue</h1>
        <p className="mt-6 max-w-lg text-lg text-bone/85">
          This page has left the stage. Head back home, or see some of our shows.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" icon="arrow-right">
            Back home
          </ButtonLink>
          <ButtonLink href="/shows" variant="outline">
            Our shows
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
