
import { describe, it, expect } from "vitest";
import {
  validateAmount04, validateCurrency04, maskAccountNumber04,
  estimateTransferFee04, calculateInterest04, paginateArray04,
  isTransactionDebit04, isTransactionCredit04,
} from "./fintechHelpers04";
import type { Transaction } from "../types";

describe("fintechHelpers04", () => {
  it("validates amount", () => {
    expect(validateAmount04(100)).toBe(true);
    expect(validateAmount04(-1)).toBe(false);
    expect(validateAmount04(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency04("USD")).toBe(true);
    expect(validateCurrency04("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber04("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee04(100, "internal")).toBe(0);
    expect(estimateTransferFee04(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest04(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray04(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray04(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit04(debit)).toBe(true);
    expect(isTransactionCredit04(credit)).toBe(true);
  });
});
