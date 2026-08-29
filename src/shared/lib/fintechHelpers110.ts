
import type { Money, CurrencyCode, Transaction, Account } from "../types";

export function calculateAvailableBalance110(account: Account): number {
  const pending = account.pendingBalance?.amount ?? 0;
  const overdraft = account.overdraftLimit?.amount ?? 0;
  return account.balance.amount - pending + overdraft;
}
export function isTransactionDebit110(tx: Transaction): boolean {
  return tx.amount.amount < 0 || ["debit","card_purchase","atm_withdrawal","fee","payment"].includes(tx.type);
}
export function isTransactionCredit110(tx: Transaction): boolean {
  return tx.amount.amount > 0 || ["credit","deposit","refund","interest"].includes(tx.type);
}
export function categorizeSpending110(transactions: Transaction[]): Record<string, number> {
  const result: Record<string, number> = {};
  for (const tx of transactions) {
    if (isTransactionDebit110(tx)) {
      const cat = tx.merchantCategory || "other";
      result[cat] = (result[cat] || 0) + Math.abs(tx.amount.amount);
    }
  }
  return result;
}
export function computeNetCashflow110(transactions: Transaction[]): number {
  return transactions.reduce((sum, tx) => sum + tx.amount.amount, 0);
}
export function filterByDateRange110(transactions: Transaction[], from: string, to: string): Transaction[] {
  return transactions.filter((tx) => tx.createdAt >= from && tx.createdAt <= to);
}
export function filterByStatus110(transactions: Transaction[], status: string): Transaction[] {
  return transactions.filter((tx) => tx.status === status);
}
export function filterByType110(transactions: Transaction[], type: string): Transaction[] {
  return transactions.filter((tx) => tx.type === type);
}
export function sortByDateDesc110(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
export function groupByMonth110(transactions: Transaction[]): Record<string, Transaction[]> {
  const groups: Record<string, Transaction[]> = {};
  for (const tx of transactions) {
    const key = tx.createdAt.slice(0, 7);
    if (!groups[key]) groups[key] = [];
    groups[key].push(tx);
  }
  return groups;
}
export function sumByCurrency110(transactions: Transaction[]): Record<string, number> {
  const sums: Record<string, number> = {};
  for (const tx of transactions) {
    const c = tx.amount.currency;
    sums[c] = (sums[c] || 0) + tx.amount.amount;
  }
  return sums;
}
export function averageTransactionAmount110(transactions: Transaction[]): number {
  if (transactions.length === 0) return 0;
  return transactions.reduce((s, t) => s + Math.abs(t.amount.amount), 0) / transactions.length;
}
export function countByStatus110(transactions: Transaction[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const tx of transactions) counts[tx.status] = (counts[tx.status] || 0) + 1;
  return counts;
}
export function getPendingTotal110(transactions: Transaction[]): number {
  return transactions.filter((tx) => tx.status === "pending" || tx.status === "processing")
    .reduce((s, tx) => s + Math.abs(tx.amount.amount), 0);
}
export function validateAmount110(amount: number): boolean {
  return Number.isFinite(amount) && amount > 0 && amount < 1_000_000_000;
}
export function validateCurrency110(currency: string): currency is CurrencyCode {
  return ["USD","EUR","GBP","JPY","CHF","CAD","AUD","SGD","HKD","INR"].includes(currency);
}
export function formatAccountDisplayName110(account: Account): string {
  return account.nickname || account.name || `Account ${account.id.slice(0, 8)}`;
}
export function maskAccountNumber110(number: string): string {
  if (number.length <= 4) return number;
  return "*".repeat(number.length - 4) + number.slice(-4);
}
export function maskIban110(iban: string): string {
  if (iban.length <= 8) return iban;
  return iban.slice(0, 4) + "*".repeat(iban.length - 8) + iban.slice(-4);
}
export function isAccountActive110(account: Account): boolean {
  return account.status === "active";
}
export function canTransferFrom110(account: Account): boolean {
  return isAccountActive110(account) && calculateAvailableBalance110(account) > 0;
}
export function estimateTransferFee110(amount: number, rail: string): number {
  const fees: Record<string, number> = { internal: 0, sepa_instant: 0.5, ach: 0.25, fedwire: 15, swift: 25 };
  const base = fees[rail] ?? 1;
  return amount > 10000 ? base + amount * 0.0001 : base;
}
export function calculateInterest110(principal: number, rate: number, days: number): number {
  return (principal * rate * days) / 36500;
}
export function projectBalance110(current: number, monthlyIn: number, monthlyOut: number, months: number): number {
  return current + (monthlyIn - monthlyOut) * months;
}
export function riskScoreFromActivity110(txCount: number, failedCount: number, avgAmount: number): number {
  let score = 20;
  if (txCount > 100) score += 10;
  if (failedCount > 5) score += 30;
  if (avgAmount > 5000) score += 15;
  return Math.min(100, score);
}
export function shouldFlagTransaction110(tx: Transaction, threshold: number): boolean {
  return Math.abs(tx.amount.amount) >= threshold || tx.status === "held" || tx.status === "disputed";
}
export function buildTransactionSummary110(transactions: Transaction[]) {
  let totalIn = 0, totalOut = 0;
  for (const tx of transactions) {
    if (tx.amount.amount >= 0) totalIn += tx.amount.amount;
    else totalOut += Math.abs(tx.amount.amount);
  }
  const count = transactions.length;
  return { totalIn, totalOut, net: totalIn - totalOut, count, avg: count > 0 ? (totalIn + totalOut) / count : 0 };
}
export function paginateArray110<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
export function searchTransactions110(transactions: Transaction[], query: string): Transaction[] {
  const q = query.toLowerCase().trim();
  if (!q) return transactions;
  return transactions.filter((tx) =>
    tx.description.toLowerCase().includes(q) ||
    (tx.merchantName && tx.merchantName.toLowerCase().includes(q)) ||
    (tx.reference && tx.reference.toLowerCase().includes(q))
  );
}
export function convertCurrencyApprox110(amount: number, from: CurrencyCode, to: CurrencyCode, rates: Record<string, number>): number {
  if (from === to) return amount;
  const fromRate = rates[from] ?? 1;
  const toRate = rates[to] ?? 1;
  return (amount / fromRate) * toRate;
}
