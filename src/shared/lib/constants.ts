
/** Fintech application constants */
export const APP_NAME = "Neobank";
export const APP_VERSION = "1.0.0";
export const DEFAULT_CURRENCY = "USD" as const;
export const SUPPORTED_CURRENCIES = [
  "USD", "EUR", "GBP", "JPY", "CHF", "CAD", "AUD", "SGD", "HKD", "INR",
  "BRL", "MXN", "ZAR", "SEK", "NOK", "DKK", "PLN", "AED", "SAR", "TRY",
] as const;

export const ACCOUNT_TYPES = [
  "checking", "savings", "current", "business", "joint", "trust",
  "escrow", "money_market", "cd", "ira", "brokerage",
] as const;

export const TRANSACTION_TYPES = [
  "credit", "debit", "transfer", "payment", "fee", "interest", "refund",
  "chargeback", "fx_conversion", "card_purchase", "atm_withdrawal",
  "direct_debit", "standing_order", "wire", "ach", "sepa", "faster_payments",
  "instant", "cheque", "deposit", "withdrawal",
] as const;

export const PAYMENT_RAILS = [
  "sepa_instant", "sepa_credit", "faster_payments", "chaps", "bacs",
  "ach", "fedwire", "swift", "rtp", "pix", "upi", "internal",
] as const;

export const CARD_NETWORKS = ["visa", "mastercard", "amex", "discover", "unionpay", "jcb"] as const;

export const RISK_LEVELS = ["low", "medium", "high", "critical"] as const;

export const KYC_STATUSES = [
  "not_started", "in_progress", "pending_review", "approved", "rejected", "expired", "requires_update",
] as const;

export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;
export const DEFAULT_PAGE_SIZE = 25;

export const DATE_RANGES = [
  { label: "Last 7 days", value: "7d" },
  { label: "Last 30 days", value: "30d" },
  { label: "Last 90 days", value: "90d" },
  { label: "Year to date", value: "ytd" },
  { label: "Last 12 months", value: "1y" },
] as const;

export const MERCHANT_CATEGORIES = [
  "groceries", "dining", "transport", "entertainment", "shopping",
  "utilities", "travel", "health", "education", "subscriptions",
  "salary", "transfer", "fees", "investment", "rent", "insurance", "atm", "other",
] as const;

export const NAVIGATION_ITEMS = [
  { path: "/", label: "Dashboard", icon: "layout-dashboard" },
  { path: "/accounts", label: "Accounts", icon: "wallet" },
  { path: "/transactions", label: "Transactions", icon: "arrow-left-right" },
  { path: "/payments", label: "Payments", icon: "send" },
  { path: "/cards", label: "Cards", icon: "credit-card" },
  { path: "/investments", label: "Investments", icon: "trending-up" },
  { path: "/loans", label: "Loans", icon: "landmark" },
  { path: "/analytics", label: "Analytics", icon: "bar-chart-3" },
  { path: "/compliance", label: "Compliance", icon: "shield-check" },
  { path: "/settings", label: "Settings", icon: "settings" },
] as const;

export const ERROR_MESSAGES = {
  NETWORK: "Unable to reach the server. Please check your connection.",
  UNAUTHORIZED: "Your session has expired. Please sign in again.",
  FORBIDDEN: "You do not have permission to perform this action.",
  NOT_FOUND: "The requested resource was not found.",
  VALIDATION: "Please correct the highlighted fields.",
  RATE_LIMIT: "Too many requests. Please try again later.",
  SERVER: "Something went wrong on our side. Please try again.",
  INSUFFICIENT_FUNDS: "Insufficient funds for this transaction.",
  LIMIT_EXCEEDED: "This transaction exceeds your available limit.",
  ACCOUNT_FROZEN: "This account is currently frozen.",
  INVALID_IBAN: "The IBAN provided is invalid.",
  INVALID_AMOUNT: "Please enter a valid amount greater than zero.",
} as const;

export const SUCCESS_MESSAGES = {
  TRANSFER_INITIATED: "Transfer initiated successfully.",
  PAYMENT_SCHEDULED: "Payment has been scheduled.",
  CARD_FROZEN: "Card has been frozen.",
  CARD_UNFROZEN: "Card has been unfrozen.",
  PROFILE_UPDATED: "Profile updated successfully.",
  PASSWORD_CHANGED: "Password changed successfully.",
  ACCOUNT_OPENED: "Account opened successfully.",
} as const;
