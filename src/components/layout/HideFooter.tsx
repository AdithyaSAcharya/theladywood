"use client";

import { useEffect } from "react";

/**
 * Hides the site footer while the page that renders this is on screen.
 * Next keeps pages you have left mounted but hidden, and React runs this
 * effect's cleanup when that happens, so the footer comes back on the next page.
 */
export function HideFooter() {
  useEffect(() => {
    document.body.dataset.hideFooter = "";
    return () => {
      delete document.body.dataset.hideFooter;
    };
  }, []);
  return null;
}
