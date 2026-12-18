// Pure helpers for the GitHub contribution graph (shared by server data loading and the client graph).
import type { Contributions } from "./types";

/** Fixed intensity bands, so a colour always means the same amount of work (GitHub's quartiles shift with your busiest day). */
export const CONTRIBUTION_LEVELS = [
  { level: 1, min: 1, max: 3, label: "1–3" },
  { level: 2, min: 4, max: 9, label: "4–9" },
  { level: 3, min: 10, max: 19, label: "10–19" },
  { level: 4, min: 20, max: 29, label: "20–29" },
  { level: 5, min: 30, max: Infinity, label: "30+" },
] as const;

/** 0 = no contributions, 1–5 = the bands above */
export function levelFor(count: number): number {
  if (!Number.isFinite(count) || count <= 0) return 0;
  for (const band of CONTRIBUTION_LEVELS) if (count <= band.max) return band.level;
  return CONTRIBUTION_LEVELS.length;
}

/** Re-derives every day's level from its count (works for live data and the bundled snapshot). */
export function withLevels(data: Contributions): Contributions {
  return {
    total: data.total,
    weeks: data.weeks.map((week) => week.map(([date, count]) => [date, count, levelFor(count)] as [string, number, number])),
  };
}

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-01-20" → "Tuesday, January 20, 2026" — computed in UTC so server and browser always agree, whatever the time zone. */
export function formatDay(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return `${DAYS[dt.getUTCDay()]}, ${MONTHS[m - 1]} ${d}, ${y}`;
}

/** "No contributions" / "1 contribution" / "12 contributions" */
export function formatCount(count: number): string {
  if (count <= 0) return "No contributions";
  return `${count.toLocaleString("en-US")} contribution${count === 1 ? "" : "s"}`;
}
