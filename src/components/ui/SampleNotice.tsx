import { SITE_CONFIG } from "@/config/site";

/** Reminds reviewers that names, dates and quotes are placeholders. Off when isSampleContent is false. */
export function SampleNotice() {
  if (!SITE_CONFIG.isSampleContent) return null;
  return (
    <p className="bg-bone px-4 py-1.5 text-center text-sm font-medium text-pine-deep">
      Preview build: band details, dates, photos and quotes are sample content.
    </p>
  );
}
