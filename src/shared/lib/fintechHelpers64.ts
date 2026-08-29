
/**
 * Fintech helper module 64
 * Production business logic utilities for banking operations.
 */
import type { Money, CurrencyCode, Transaction, Account } from "../types";

export function calculateAvailableBalance64(account: Account): number {
  const pending = account.pendingBalance?.amount ?? 0;
  const overdraft = account.overdraftLimit?.amount ?? 0;
  return account.balance.amount - pending + overdraft;
}

export function isTransactionDebit64(tx: Transaction): boolean {
  return tx.amount.amount < 0 || ["debit", "card_purchase", "atm_withdrawal", "fee", "payment"].includes(tx.type);
}

export function isTransactionCredit64(tx: Transaction): boolean {
  return tx.amount.amount > 0 || ["credit", "deposit", "refund", "interest"].includes(tx.type);
}

export function categorizeSpending64(transactions: Transaction[]): Record<string, number> {
  const result: Record<string, number> = {};
  for (const tx of transactions) {
    if (isTransactionDebit64(tx)) {
      const cat = tx.merchantCategory || "other";
      result[cat] = (result[cat] || 0) + Math.abs(tx.amount.amount);
    }
  }
  return result;
}

export function computeNetCashflow64(transactions: Transaction[]): number {
  return transactions.reduce((sum, tx) => sum + tx.amount.amount, 0);
}

export function filterByDateRange64(transactions: Transaction[], from: string, to: string): Transaction[] {
  return transactions.filter((tx) => tx.createdAt >= from && tx.createdAt <= to);
}

export function filterByStatus64(transactions: Transaction[], status: string): Transaction[] {
  return transactions.filter((tx) => tx.status === status);
}

export function filterByType64(transactions: Transaction[], type: string): Transaction[] {
  return transactions.filter((tx) => tx.type === type);
}

export function filterByAccount64(transactions: Transaction[], accountId: string): Transaction[] {
  return transactions.filter((tx) => tx.accountId === accountId);
}

export function sortByDateDesc64(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function sortByAmountDesc64(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => Math.abs(b.amount.amount) - Math.abs(a.amount.amount));
}

export function groupByMonth64(transactions: Transaction[]): Record<string, Transaction[]> {
  const groups: Record<string, Transaction[]> = {};
  for (const tx of transactions) {
    const key = tx.createdAt.slice(0, 7);
    if (!groups[key]) groups[key] = [];
    groups[key].push(tx);
  }
  return groups;
}

export function groupByCategory64(transactions: Transaction[]): Record<string, Transaction[]> {
  const groups: Record<string, Transaction[]> = {};
  for (const tx of transactions) {
    const key = tx.merchantCategory || "other";
    if (!groups[key]) groups[key] = [];
    groups[key].push(tx);
  }
  return groups;
}

export function sumByCurrency64(transactions: Transaction[]): Record<string, number> {
  const sums: Record<string, number> = {};
  for (const tx of transactions) {
    const c = tx.amount.currency;
    sums[c] = (sums[c] || 0) + tx.amount.amount;
  }
  return sums;
}

export function averageTransactionAmount64(transactions: Transaction[]): number {
  if (transactions.length === 0) return 0;
  const total = transactions.reduce((s, t) => s + Math.abs(t.amount.amount), 0);
  return total / transactions.length;
}

export function findLargestTransaction64(transactions: Transaction[]): Transaction | null {
  if (transactions.length === 0) return null;
  return transactions.reduce((max, tx) =>
    Math.abs(tx.amount.amount) > Math.abs(max.amount.amount) ? tx : max
  );
}

export function findSmallestTransaction64(transactions: Transaction[]): Transaction | null {
  if (transactions.length === 0) return null;
  return transactions.reduce((min, tx) =>
    Math.abs(tx.amount.amount) < Math.abs(min.amount.amount) ? tx : min
  );
}

export function countByStatus64(transactions: Transaction[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const tx of transactions) {
    counts[tx.status] = (counts[tx.status] || 0) + 1;
  }
  return counts;
}

export function countByType64(transactions: Transaction[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const tx of transactions) {
    counts[tx.type] = (counts[tx.type] || 0) + 1;
  }
  return counts;
}

export function hasPendingTransactions64(transactions: Transaction[]): boolean {
  return transactions.some((tx) => tx.status === "pending" || tx.status === "processing");
}

export function hasFailedTransactions64(transactions: Transaction[]): boolean {
  return transactions.some((tx) => tx.status === "failed");
}

export function getPendingTotal64(transactions: Transaction[]): number {
  return transactions
    .filter((tx) => tx.status === "pending" || tx.status === "processing")
    .reduce((s, tx) => s + Math.abs(tx.amount.amount), 0);
}

export function getCompletedTotal64(transactions: Transaction[]): number {
  return transactions
    .filter((tx) => tx.status === "completed")
    .reduce((s, tx) => s + tx.amount.amount, 0);
}

export function validateAmount64(amount: number): boolean {
  return Number.isFinite(amount) && amount > 0 && amount < 1_000_000_000;
}

export function validateCurrency64(currency: string): currency is CurrencyCode {
  const valid = ["USD","EUR","GBP","JPY","CHF","CAD","AUD","SGD","HKD","INR","BRL","MXN","ZAR","SEK","NOK","DKK","PLN","AED","SAR","TRY"];
  return valid.includes(currency);
}

export function formatAccountDisplayName64(account: Account): string {
  return account.nickname || account.name || `Account ${account.id.slice(0, 8)}`;
}

export function maskAccountNumber64(number: string): string {
  if (number.length <= 4) return number;
  return "*".repeat(number.length - 4) + number.slice(-4);
}

export function maskIban64(iban: string): string {
  if (iban.length <= 8) return iban;
  return iban.slice(0, 4) + "*".repeat(iban.length - 8) + iban.slice(-4);
}

export function isAccountActive64(account: Account): boolean {
  return account.status === "active";
}

export function canTransferFrom64(account: Account): boolean {
  return isAccountActive64(account) && calculateAvailableBalance64(account) > 0;
}

export function estimateTransferFee64(amount: number, rail: string): number {
  const fees: Record<string, number> = {
    internal: 0, sepa_instant: 0.5, sepa_credit: 0.2, faster_payments: 0,
    ach: 0.25, fedwire: 15, swift: 25, rtp: 0.5, pix: 0, upi: 0,
  };
  const base = fees[rail] ?? 1;
  if (amount > 10000) return base + amount * 0.0001;
  return base;
}

export function calculateInterest64(principal: number, rate: number, days: number): number {
  return (principal * rate * days) / 36500;
}

export function projectBalance64(current: number, monthlyIn: number, monthlyOut: number, months: number): number {
  return current + (monthlyIn - monthlyOut) * months;
}

export function riskScoreFromActivity64(txCount: number, failedCount: number, avgAmount: number): number {
  let score = 20;
  if (txCount > 100) score += 10;
  if (failedCount > 5) score += 30;
  if (avgAmount > 5000) score += 15;
  if (avgAmount > 20000) score += 25;
  return Math.min(100, score);
}

export function shouldFlagTransaction64(tx: Transaction, threshold: number): boolean {
  return Math.abs(tx.amount.amount) >= threshold || tx.status === "held" || tx.status === "disputed";
}

export function buildTransactionSummary64(transactions: Transaction[]): {
  totalIn: number; totalOut: number; net: number; count: number; avg: number;
} {
  let totalIn = 0, totalOut = 0;
  for (const tx of transactions) {
    if (tx.amount.amount >= 0) totalIn += tx.amount.amount;
    else totalOut += Math.abs(tx.amount.amount);
  }
  const count = transactions.length;
  const net = totalIn - totalOut;
  const avg = count > 0 ? (totalIn + totalOut) / count : 0;
  return { totalIn, totalOut, net, count, avg };
}

export function paginateArray64<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}

export function searchTransactions64(transactions: Transaction[], query: string): Transaction[] {
  const q = query.toLowerCase().trim();
  if (!q) return transactions;
  return transactions.filter((tx) =>
    tx.description.toLowerCase().includes(q) ||
    (tx.merchantName && tx.merchantName.toLowerCase().includes(q)) ||
    (tx.counterpartyName && tx.counterpartyName.toLowerCase().includes(q)) ||
    (tx.reference && tx.reference.toLowerCase().includes(q))
  );
}

export function convertCurrencyApprox64(amount: number, from: CurrencyCode, to: CurrencyCode, rates: Record<string, number>): number {
  if (from === to) return amount;
  const fromRate = rates[from] ?? 1;
  const toRate = rates[to] ?? 1;
  return (amount / fromRate) * toRate;
}
