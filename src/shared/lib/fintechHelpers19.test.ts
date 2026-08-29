
import { describe, it, expect } from "vitest";
import {
  validateAmount19, validateCurrency19, maskAccountNumber19,
  estimateTransferFee19, calculateInterest19, paginateArray19,
  isTransactionDebit19, isTransactionCredit19,
} from "./fintechHelpers19";
import type { Transaction } from "../types";

describe("fintechHelpers19", () => {
  it("validates amount", () => {
    expect(validateAmount19(100)).toBe(true);
    expect(validateAmount19(-1)).toBe(false);
    expect(validateAmount19(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency19("USD")).toBe(true);
    expect(validateCurrency19("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber19("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee19(100, "internal")).toBe(0);
    expect(estimateTransferFee19(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest19(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray19(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray19(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit19(debit)).toBe(true);
    expect(isTransactionCredit19(credit)).toBe(true);
  });
});
