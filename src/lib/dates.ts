import type { Show } from "@/types/content";

/**
 * Show dates are plain calendar dates ("2026-11-29"). They are formatted as
 * UTC so a visitor's own time zone never shifts the printed day.
 */

function toUtcDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

function format(isoDate: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(toUtcDate(isoDate));
}

export interface DateParts {
  day: string;
  month: string;
  year: string;
}

export function dateParts(isoDate: string): DateParts {
  return {
    day: format(isoDate, { day: "2-digit" }),
    month: format(isoDate, { month: "short" }),
    year: format(isoDate, { year: "numeric" }),
  };
}

const short = (isoDate: string) => format(isoDate, { day: "numeric", month: "short", year: "numeric" });

/** "29 Nov 2026", "21–24 Aug 2025", "30 Aug – 2 Sep 2025" or "From 22 Feb 2025". */
export function formatShowDates({ startDate, endDate, endUnknown }: Show): string {
  if (endUnknown) return `From ${short(startDate)}`;
  if (!endDate || endDate === startDate) return short(startDate);

  const start = dateParts(startDate);
  const end = dateParts(endDate);
  if (start.year !== end.year) return `${short(startDate)} – ${short(endDate)}`;
  if (start.month !== end.month) return `${Number(start.day)} ${start.month} – ${short(endDate)}`;
  return `${Number(start.day)}–${Number(end.day)} ${end.month} ${end.year}`;
}
