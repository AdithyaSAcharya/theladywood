/**
 * Show dates are plain local calendar dates ("2026-12-12") in the band's time
 * zone. They are formatted as UTC so a visitor's own time zone never shifts
 * the printed day.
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
  weekday: string;
  year: string;
}

export function dateParts(isoDate: string): DateParts {
  return {
    day: format(isoDate, { day: "2-digit" }),
    month: format(isoDate, { month: "short" }),
    weekday: format(isoDate, { weekday: "short" }),
    year: format(isoDate, { year: "numeric" }),
  };
}

export function formatLongDate(isoDate: string): string {
  return format(isoDate, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

/** "20:30" → "8:30 pm" */
export function formatTime(time: string): string {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "pm" : "am";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

/** Today's calendar date in the given IANA time zone, as YYYY-MM-DD. */
export function todayIn(timeZone: string, now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

/** UTC offset such as "+05:30" for a time zone on a given date. */
export function utcOffset(timeZone: string, isoDate: string): string {
  const name = new Intl.DateTimeFormat("en-US", { timeZone, timeZoneName: "longOffset" })
    .formatToParts(toUtcDate(isoDate))
    .find((part) => part.type === "timeZoneName")?.value;
  const offset = name?.replace("GMT", "") ?? "";
  return offset === "" ? "+00:00" : offset;
}
