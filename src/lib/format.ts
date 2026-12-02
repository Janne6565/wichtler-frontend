/** German date and money formatting, matching the copy in the design. */
const LOCALE = "de-DE";

export function formatBudget(budget: number): string {
  return new Intl.NumberFormat(LOCALE, {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(budget) ? 0 : 2,
  }).format(budget);
}

/** "2026-12-19" as a local date, without the UTC shift `new Date(string)` would apply. */
export function parseLocalDate(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year ?? 1970, (month ?? 1) - 1, day ?? 1);
}

/** "18:00:00" or "18:00" to "18 Uhr" / "18:30 Uhr". */
export function formatTime(time: string | null | undefined): string | null {
  if (!time) return null;
  const [hours = "0", minutes = "00"] = time.split(":");
  return minutes === "00" ? `${Number(hours)} Uhr` : `${Number(hours)}:${minutes} Uhr`;
}

/** "Fr, 19. Dez., 18 Uhr" */
export function formatShortDateTime(isoDate: string, time?: string | null): string {
  const date = new Intl.DateTimeFormat(LOCALE, { weekday: "short", day: "numeric", month: "short" }).format(
    parseLocalDate(isoDate),
  );
  const clock = formatTime(time);
  return clock ? `${date}, ${clock}` : date;
}

/** "Freitag, 19. Dezember, 18 Uhr" */
export function formatLongDateTime(isoDate: string, time?: string | null): string {
  const date = new Intl.DateTimeFormat(LOCALE, { weekday: "long", day: "numeric", month: "long" }).format(
    parseLocalDate(isoDate),
  );
  const clock = formatTime(time);
  return clock ? `${date}, ${clock}` : date;
}

/** "19. Dez." */
export function formatDayMonth(isoDateOrInstant: string): string {
  const date = isoDateOrInstant.length === 10 ? parseLocalDate(isoDateOrInstant) : new Date(isoDateOrInstant);
  return new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short" }).format(date);
}

/** "12. Dezember" */
export function formatDayMonthLong(instant: string): string {
  return new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long" }).format(new Date(instant));
}

/** "Freitag, 5. Dezember, 20:03" */
export function formatInstantLong(instant: string): string {
  return new Intl.DateTimeFormat(LOCALE, {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(instant));
}

/** "Mo, 1. Dez., 19:42" */
export function formatInstantShort(instant: string): string {
  return new Intl.DateTimeFormat(LOCALE, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(instant));
}

/** "Fr, 18 Uhr" */
export function formatWeekdayTime(isoDate: string, time?: string | null): string {
  const weekday = new Intl.DateTimeFormat(LOCALE, { weekday: "short" }).format(parseLocalDate(isoDate));
  const clock = formatTime(time);
  return clock ? `${weekday}, ${clock}` : weekday;
}

/** Whole calendar days from today to the date; negative once it has passed. */
export function daysUntil(isoDate: string, now: Date = new Date()): number {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((parseLocalDate(isoDate).getTime() - today.getTime()) / 86_400_000);
}

/** German genitive for a first name: "Lenas", but "Jonas’" for names ending in s, x, z or ß. */
export function genitive(name: string): string {
  return /[sxzß]$/i.test(name) ? `${name}’` : `${name}s`;
}

export function initial(name: string): string {
  return Array.from(name.trim())[0]?.toUpperCase() ?? "?";
}
