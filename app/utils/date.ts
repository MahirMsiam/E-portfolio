export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC", // ISO dates parse as UTC midnight; don't shift a day for viewers west of UTC
  });
}
