import { Icon } from "@/components/ui/Icon";
import type { SocialLink } from "@/types/content";

interface SocialLinksProps {
  links: SocialLink[];
  /** Name used in each link's accessible label, e.g. "The Ladywood on Instagram". */
  owner: string;
  size?: "sm" | "md";
}

export function SocialLinks({ links, owner, size = "md" }: SocialLinksProps) {
  const box = size === "sm" ? "size-10" : "size-12";
  return (
    <ul className="flex flex-wrap gap-2">
      {links.map((link) => (
        <li key={`${link.platform}-${link.href}`}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${owner} on ${link.label}`}
            className={`${box} grid place-items-center border border-line text-bone transition-colors hover:border-ember hover:bg-ember hover:text-pine-deep`}
          >
            <Icon name={link.platform} size={size === "sm" ? 18 : 20} />
          </a>
        </li>
      ))}
    </ul>
  );
}
