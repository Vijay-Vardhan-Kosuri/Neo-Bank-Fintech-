
/**
 * Business logic for transactions feature module 03
 */
import type { Transaction, Account, Money } from "@/shared/types";

export function computeTransactionsMetrics03(items: any[]): {
  total: number; active: number; pending: number; sum: number; avg: number;
} {
  let active = 0, pending = 0, sum = 0;
  for (const item of items) {
    if (item.status === "active" || item.status === "completed") active++;
    if (item.status === "pending" || item.status === "processing") pending++;
    sum += item.amount?.amount ?? item.balance?.amount ?? 0;
  }
  return { total: items.length, active, pending, sum, avg: items.length ? sum / items.length : 0 };
}

export function filterTransactionsByStatus03(items: any[], status: string): any[] {
  return items.filter((x) => x.status === status);
}

export function filterTransactionsByDate03(items: any[], from: string, to: string): any[] {
  return items.filter((x) => {
    const d = x.createdAt || x.updatedAt || "";
    return d >= from && d <= to;
  });
}

export function sortTransactionsByDate03(items: any[], dir: "asc" | "desc" = "desc"): any[] {
  return [...items].sort((a, b) => {
    const da = a.createdAt || "";
    const db = b.createdAt || "";
    return dir === "desc" ? db.localeCompare(da) : da.localeCompare(db);
  });
}

export function sortTransactionsByAmount03(items: any[], dir: "asc" | "desc" = "desc"): any[] {
  return [...items].sort((a, b) => {
    const aa = Math.abs(a.amount?.amount ?? a.balance?.amount ?? 0);
    const bb = Math.abs(b.amount?.amount ?? b.balance?.amount ?? 0);
    return dir === "desc" ? bb - aa : aa - bb;
  });
}

export function searchTransactions03(items: any[], query: string): any[] {
  const q = query.toLowerCase().trim();
  if (!q) return items;
  return items.filter((x) =>
    String(x.name || "").toLowerCase().includes(q) ||
    String(x.description || "").toLowerCase().includes(q) ||
    String(x.merchantName || "").toLowerCase().includes(q) ||
    String(x.id || "").toLowerCase().includes(q)
  );
}

export function paginateTransactions03<T>(items: T[], page: number, size: number): T[] {
  const start = (page - 1) * size;
  return items.slice(start, start + size);
}

export function validateTransactionsForm03(values: Record<string, unknown>): Record<string, string> {
  const errors: Record<string, string> = {};
  if (values.amount != null) {
    const n = Number(values.amount);
    if (!Number.isFinite(n) || n <= 0) errors.amount = "Enter a valid positive amount";
    if (n > 1_000_000) errors.amount = "Amount exceeds maximum limit";
  }
  if (values.toName != null && String(values.toName).trim().length < 2) {
    errors.toName = "Recipient name is required";
  }
  if (values.iban != null && !/^[A-Z]{2}[0-9]{2}[A-Z0-9]{11,30}$/.test(String(values.iban))) {
    errors.iban = "Invalid IBAN format";
  }
  if (values.reference != null && String(values.reference).length > 140) {
    errors.reference = "Reference is too long (max 140 characters)";
  }
  return errors;
}

export function buildTransactionsSummaryText03(metrics: { total: number; active: number; pending: number; sum: number }): string {
  return `Total: ${metrics.total} | Active: ${metrics.active} | Pending: ${metrics.pending} | Sum: ${metrics.sum.toFixed(2)}`;
}

export function groupTransactionsByMonth03(items: any[]): Record<string, any[]> {
  const groups: Record<string, any[]> = {};
  for (const item of items) {
    const key = String(item.createdAt || "").slice(0, 7) || "unknown";
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
  }
  return groups;
}

export function exportTransactionsCsv03(items: any[]): string {
  if (items.length === 0) return "";
  const keys = Object.keys(items[0]).filter((k) => typeof items[0][k] !== "object");
  const header = keys.join(",");
  const rows = items.map((item) => keys.map((k) => JSON.stringify(item[k] ?? "")).join(","));
  return [header, ...rows].join("\n");
}
