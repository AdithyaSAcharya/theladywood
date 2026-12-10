import { LogoLoader } from "@/components/ui/LogoLoader";

/** Shown while the next page loads. */
export default function Loading() {
  return (
    <div className="flex min-h-svh items-center justify-center">
      <LogoLoader label="Loading the page" className="h-20" />
    </div>
  );
}
