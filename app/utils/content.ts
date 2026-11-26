// ISO date strings ("YYYY-MM" / "YYYY-MM-DD") compare correctly as plain strings.
export function sortNewest<T>(items: T[], date: (item: T) => string): T[] {
  return [...items].sort((a, b) => date(b).localeCompare(date(a)));
}

export function formatMonthYear(date: string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
