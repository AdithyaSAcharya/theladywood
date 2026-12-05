import { cacheLife } from "next/cache";
import { SITE_CONFIG } from "@/config/site";
import { SHOWS } from "@/content/shows";
import { todayIn } from "@/lib/dates";
import type { Show, ShowSchedule, ShowStatus } from "@/types/content";

/**
 * Splits the calendar into upcoming and past shows. The result is cached and
 * refreshed hourly, so a show moves to "past" the day after it happens
 * without a redeploy.
 */
export async function getShowSchedule(): Promise<ShowSchedule> {
  "use cache";
  cacheLife("hours");

  const today = todayIn(SITE_CONFIG.timeZone);
  const byDate = (a: Show, b: Show) => a.date.localeCompare(b.date);

  return {
    upcoming: SHOWS.filter((show) => show.date >= today).sort(byDate),
    past: SHOWS.filter((show) => show.date < today).sort((a, b) => byDate(b, a)),
  };
}

export const SHOW_STATUS_LABEL: Record<ShowStatus, string> = {
  "on-sale": "Tickets",
  "few-left": "Few left",
  "sold-out": "Sold out",
  "free-entry": "Free entry",
  private: "Private event",
};
