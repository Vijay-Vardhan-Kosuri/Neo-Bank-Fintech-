import type { Account } from "@/shared/types";
import { createMoney } from "@/shared/utils";

export const mockAccounts: Account[] = [
  {
    id: "acc-001", userId: "user-1", type: "checking", status: "active", name: "Everyday Checking", nickname: "Main",
    currency: "USD", balance: createMoney(12450.75, "USD"), availableBalance: createMoney(12300, "USD"),
    pendingBalance: createMoney(150.75, "USD"), iban: "US12NEOB00000000000001", accountNumber: "****4521",
    routingNumber: "021000021", openedAt: "2022-03-15T10:00:00Z", lastActivityAt: "2025-08-28T14:22:00Z", tags: ["primary"], metadata: {},
  },
  {
    id: "acc-002", userId: "user-1", type: "savings", status: "active", name: "High-Yield Savings", nickname: "Emergency",
    currency: "USD", balance: createMoney(45230.12, "USD"), availableBalance: createMoney(45230.12, "USD"),
    pendingBalance: createMoney(0, "USD"), interestRate: 4.25, openedAt: "2022-03-15T10:05:00Z",
    lastActivityAt: "2025-08-27T09:11:00Z", tags: ["savings"], metadata: {},
  },
  {
    id: "acc-003", userId: "user-1", type: "business", status: "active", name: "Business Operating",
    currency: "USD", balance: createMoney(89420.5, "USD"), availableBalance: createMoney(85000, "USD"),
    pendingBalance: createMoney(4420.5, "USD"), iban: "US12NEOB00000000000003", openedAt: "2023-01-10T08:00:00Z",
    lastActivityAt: "2025-08-28T16:45:00Z", tags: ["business"], metadata: {},
  },
  {
    id: "acc-004", userId: "user-1", type: "checking", status: "active", name: "EUR Current Account",
    currency: "EUR", balance: createMoney(8750.3, "EUR"), availableBalance: createMoney(8750.3, "EUR"),
    pendingBalance: createMoney(0, "EUR"), iban: "DE89370400440532013000", bic: "COBADEFFXXX",
    openedAt: "2023-06-01T12:00:00Z", lastActivityAt: "2025-08-26T11:30:00Z", tags: ["multi-currency"], metadata: {},
  },
  {
    id: "acc-005", userId: "user-1", type: "checking", status: "active", name: "GBP Current Account",
    currency: "GBP", balance: createMoney(3210, "GBP"), availableBalance: createMoney(3210, "GBP"),
    pendingBalance: createMoney(0, "GBP"), sortCode: "04-00-04", accountNumber: "****8899",
    openedAt: "2024-01-15T09:00:00Z", lastActivityAt: "2025-08-25T17:00:00Z", tags: ["multi-currency"], metadata: {},
  },
];
