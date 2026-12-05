import { whatsappHref } from "@/config/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";

interface BookingCtaProps {
  title?: string;
  text?: string;
}

/** Full-width vermilion band that ends most pages with a booking prompt. */
export function BookingCta({
  title = "Book The Ladywood",
  text = "Festivals, venues, weddings, corporate nights and private parties. Tell us about your event and we'll send availability and a quote.",
}: BookingCtaProps) {
  return (
    <section aria-labelledby="booking-cta" className="bg-ember text-pine-deep">
      <Container className="grid gap-8 py-16 sm:py-24 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-end">
        <div>
          <h2 id="booking-cta" className="text-[clamp(3.5rem,10vw,8.5rem)]">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-lg font-medium">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <ButtonLink
            href="/contact"
            icon="arrow-right"
            className="bg-pine-deep! text-bone! hover:bg-bone! hover:text-pine-deep!"
          >
            Send an enquiry
          </ButtonLink>
          <ButtonLink
            href={whatsappHref()}
            variant="outline"
            icon="whatsapp"
            className="border-pine-deep! text-pine-deep! hover:bg-pine-deep! hover:text-bone!"
          >
            WhatsApp
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
