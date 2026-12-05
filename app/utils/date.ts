export function formatDate(date: string) {
  if (date.length === 4) return date; // year only: don't invent a month
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: date.length > 7 ? "numeric" : undefined, // "YYYY-MM" has no day to show
    year: "numeric",
    timeZone: "UTC", // ISO dates parse as UTC midnight; don't shift a day for viewers west of UTC
  });
}
