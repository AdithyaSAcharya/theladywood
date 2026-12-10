"use client";

import Link from "next/link";
import { useEffect } from "react";
import { buttonClass } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/LogoMark";

interface ErrorPageProps {
  error: unknown;
  retry: () => void;
}

export default function ErrorPage({ error, retry }: ErrorPageProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="flex min-h-[80svh] items-center pt-32 pb-20">
      <Container>
        <LogoMark className="mb-8 h-16 w-auto text-bone/80" />
        <p className="font-semibold text-ember">Something went wrong</p>
        <h1 className="mt-3 text-[clamp(3.5rem,12vw,10rem)]">Feedback on stage</h1>
        <p className="mt-6 max-w-lg text-lg text-bone/85">
          This page hit a problem while loading. Try again — if it keeps happening, the rest of the site still works.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <button type="button" onClick={retry} className={buttonClass("primary")}>
            Try again
          </button>
          <Link href="/" className={buttonClass("outline")}>
            Back home
          </Link>
        </div>
      </Container>
    </section>
  );
}
