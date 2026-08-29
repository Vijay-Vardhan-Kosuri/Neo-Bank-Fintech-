import type { CurrencyCode, Money } from "../types";

const SYMBOLS: Partial<Record<CurrencyCode, string>> = {
  USD: "$", EUR: "€", GBP: "£", JPY: "¥", CHF: "CHF", CAD: "C$", AUD: "A$",
  NZD: "NZ$", SGD: "S$", HKD: "HK$", CNY: "¥", INR: "₹", BRL: "R$", MXN: "MX$",
  ZAR: "R", SEK: "kr", NOK: "kr", DKK: "kr", PLN: "zł", CZK: "Kč", HUF: "Ft",
  TRY: "₺", AED: "د.إ", SAR: "﷼",
};

export function formatMoney(money: Money, opts?: { compact?: boolean; showCode?: boolean }): string {
  const { amount, currency } = money;
  const symbol = SYMBOLS[currency] ?? currency;
  const decimals = currency === "JPY" || currency === "HUF" ? 0 : 2;
  if (opts?.compact && Math.abs(amount) >= 1_000_000) {
    return `${symbol}${(amount / 1_000_000).toFixed(1)}M` + (opts.showCode ? ` ${currency}` : "");
  }
  if (opts?.compact && Math.abs(amount) >= 1_000) {
    return `${symbol}${(amount / 1_000).toFixed(1)}K` + (opts.showCode ? ` ${currency}` : "");
  }
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
  return opts?.showCode ? `${symbol}${formatted} ${currency}` : `${symbol}${formatted}`;
}

export function createMoney(amount: number, currency: CurrencyCode): Money {
  return { amount, currency, formatted: formatMoney({ amount, currency }) };
}

export function addMoney(a: Money, b: Money): Money {
  if (a.currency !== b.currency) throw new Error(`Currency mismatch: ${a.currency} vs ${b.currency}`);
  return createMoney(a.amount + b.amount, a.currency);
}

export function subtractMoney(a: Money, b: Money): Money {
  if (a.currency !== b.currency) throw new Error(`Currency mismatch: ${a.currency} vs ${b.currency}`);
  return createMoney(a.amount - b.amount, a.currency);
}

export function multiplyMoney(m: Money, f: number): Money {
  return createMoney(m.amount * f, m.currency);
}

export function isPositive(m: Money): boolean { return m.amount > 0; }
export function isNegative(m: Money): boolean { return m.amount < 0; }
export function absMoney(m: Money): Money { return createMoney(Math.abs(m.amount), m.currency); }
