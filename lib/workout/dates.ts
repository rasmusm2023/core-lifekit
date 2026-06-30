const WEEKDAY_NAMES = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

export function startOfDay(date: Date): Date {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function toDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateKey(dateKey: string): Date {
  const [year, month, day] = dateKey.split("-").map(Number);
  return startOfDay(new Date(year, month - 1, day));
}

export function getMondayOfWeek(date: Date): Date {
  const next = startOfDay(date);
  const day = next.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  next.setDate(next.getDate() + diff);
  return next;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return startOfDay(next);
}

export function addWeeks(date: Date, weeks: number): Date {
  return addDays(date, weeks * 7);
}

export function addMonths(date: Date, months: number): Date {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months, 1);
  return startOfDay(next);
}

export function getWeekdaysMonToFri(monday: Date): Date[] {
  return Array.from({ length: 5 }, (_, index) => addDays(monday, index));
}

export function getWeekDaysMonToSun(monday: Date): Date[] {
  return Array.from({ length: 7 }, (_, index) => addDays(monday, index));
}

export function getISOWeekInfo(date: Date): { week: number; year: number } {
  const target = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  const dayNumber = target.getUTCDay() || 7;
  target.setUTCDate(target.getUTCDate() + 4 - dayNumber);
  const yearStart = new Date(Date.UTC(target.getUTCFullYear(), 0, 1));
  const week = Math.ceil(
    ((target.getTime() - yearStart.getTime()) / 86_400_000 + 1) / 7,
  );

  return { week, year: target.getUTCFullYear() };
}

export function formatWeekHeading(date: Date): string {
  const { week, year } = getISOWeekInfo(date);
  return `Week ${week} · ${year}`;
}

export function formatBiWeekHeading(firstMonday: Date): string {
  const first = getISOWeekInfo(firstMonday);
  const second = getISOWeekInfo(addWeeks(firstMonday, 1));

  if (first.year === second.year) {
    return `Weeks ${first.week}–${second.week} · ${first.year}`;
  }

  return `Week ${first.week} · ${first.year} – Week ${second.week} · ${second.year}`;
}

export function formatMonthHeading(date: Date): string {
  return date.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  });
}

export function formatDayHeading(date: Date): string {
  return date.toLocaleDateString(undefined, {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

export function formatShortDayLabel(date: Date): string {
  return date.toLocaleDateString(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

export function formatWeekdayName(date: Date): string {
  return WEEKDAY_NAMES[date.getDay()];
}

export function getMonthMatrix(date: Date): Date[] {
  const firstOfMonth = startOfDay(new Date(date.getFullYear(), date.getMonth(), 1));
  const gridStart = getMondayOfWeek(firstOfMonth);
  const lastOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  const gridEnd = addDays(getMondayOfWeek(lastOfMonth), 6);

  const days: Date[] = [];
  let cursor = gridStart;

  while (cursor <= gridEnd) {
    days.push(cursor);
    cursor = addDays(cursor, 1);
  }

  return days;
}

export function isSameMonth(left: Date, right: Date): boolean {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth()
  );
}

export function isToday(date: Date): boolean {
  return toDateKey(date) === toDateKey(new Date());
}

export function createExerciseId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `exercise-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
