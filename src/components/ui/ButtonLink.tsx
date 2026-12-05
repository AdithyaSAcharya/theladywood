import Link from "next/link";
import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";

type Variant = "primary" | "outline" | "ghost" | "whatsapp";

const VARIANT_CLASS: Record<Variant, string> = {
  primary: "bg-ember text-pine-deep hover:bg-bone",
  outline: "border-2 border-bone text-bone hover:bg-bone hover:text-pine-deep",
  ghost: "text-bone underline decoration-ember decoration-2 underline-offset-8 hover:text-ember px-0!",
  whatsapp: "bg-whatsapp text-pine-deep hover:bg-bone",
};

export const buttonClass = (variant: Variant = "primary") =>
  `inline-flex min-h-12 items-center justify-center gap-2.5 px-6 font-display text-lg font-extrabold uppercase tracking-wide transition-colors ${VARIANT_CLASS[variant]}`;

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: IconName;
  className?: string;
}

/** Internal links use next/link; anything else opens in a new tab. */
export function ButtonLink({ href, children, variant = "primary", icon, className = "" }: ButtonLinkProps) {
  const isInternal = href.startsWith("/");
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} size={20} />}
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={`${buttonClass(variant)} ${className}`}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${buttonClass(variant)} ${className}`}>
      {content}
    </a>
  );
}
