import { format, formatDistanceToNow, parseISO, isValid, subDays, startOfDay, endOfDay } from "date-fns";

export function formatDate(date: string | Date, pattern = "MMM d, yyyy"): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  if (!isValid(d)) return "Invalid date";
  return format(d, pattern);
}

export function formatDateTime(date: string | Date): string {
  return formatDate(date, "MMM d, yyyy HH:mm");
}

export function formatRelative(date: string | Date): string {
  const d = typeof date === "string" ? parseISO(date) : date;
  if (!isValid(d)) return "Invalid date";
  return formatDistanceToNow(d, { addSuffix: true });
}

export function getDateRange(period: "7d" | "30d" | "90d" | "1y"): { from: Date; to: Date } {
  const to = endOfDay(new Date());
  const days = { "7d": 7, "30d": 30, "90d": 90, "1y": 365 }[period];
  return { from: startOfDay(subDays(to, days)), to };
}
