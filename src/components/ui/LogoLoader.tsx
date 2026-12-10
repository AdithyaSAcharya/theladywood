import { LOGO_PATH, LOGO_VIEWBOX } from "@/components/ui/LogoMark";

interface LogoLoaderProps {
  /** Read out to screen readers while it shows. */
  label?: string;
  className?: string;
}

/**
 * The band's TLW mark as a loading sign: an ember line traces its outline
 * while the mark breathes in and out. Size it with a height class.
 */
export function LogoLoader({ label = "Loading", className = "h-16" }: LogoLoaderProps) {
  return (
    <span role="status" className="inline-flex">
      <svg
        viewBox={LOGO_VIEWBOX}
        aria-hidden="true"
        focusable="false"
        className={`w-auto overflow-visible ${className}`}
      >
        <path d={LOGO_PATH} fillRule="evenodd" className="logo-loader-fill" />
        <path d={LOGO_PATH} pathLength={1} className="logo-loader-trace" />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
