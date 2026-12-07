const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
] as const;

/**
 * Project dates are written as "april, 2026"; they mean the first of that month, in UTC.
 */
export function parseProjectMonth(date: string): Date {
  const [month, year] = date.split(",").map((part) => part.trim().toLowerCase());
  const monthIndex = MONTHS.indexOf(month as (typeof MONTHS)[number]);
  if (monthIndex === -1 || !/^\d{4}$/.test(year ?? "")) {
    throw new Error(`Project date "${date}" is not in the "month, yyyy" form`);
  }
  return new Date(Date.UTC(Number(year), monthIndex, 1));
}

/** A project date ("april, 2026") as a month-only `<time dateTime>` value ("2026-04"). */
export function projectMonthDateTime(date: string): string {
  return parseProjectMonth(date).toISOString().slice(0, 7);
}
