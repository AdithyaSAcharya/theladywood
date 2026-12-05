import { whatsappHref } from "@/config/site";
import { Icon } from "@/components/ui/Icon";

/** Floating WhatsApp shortcut, present on every page. */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with The Ladywood on WhatsApp"
      className="group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-whatsapp p-3.5 text-pine-deep shadow-[0_10px_30px_-8px_rgb(0_0_0/0.6)] transition-transform hover:-translate-y-0.5 sm:right-6 sm:bottom-6 sm:px-5"
    >
      <Icon name="whatsapp" size={26} />
      <span className="hidden font-semibold sm:inline">WhatsApp us</span>
    </a>
  );
}
