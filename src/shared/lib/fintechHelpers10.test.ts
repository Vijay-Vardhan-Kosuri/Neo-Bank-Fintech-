
import { describe, it, expect } from "vitest";
import {
  validateAmount10, validateCurrency10, maskAccountNumber10,
  estimateTransferFee10, calculateInterest10, paginateArray10,
  isTransactionDebit10, isTransactionCredit10,
} from "./fintechHelpers10";
import type { Transaction } from "../types";

describe("fintechHelpers10", () => {
  it("validates amount", () => {
    expect(validateAmount10(100)).toBe(true);
    expect(validateAmount10(-1)).toBe(false);
    expect(validateAmount10(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency10("USD")).toBe(true);
    expect(validateCurrency10("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber10("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee10(100, "internal")).toBe(0);
    expect(estimateTransferFee10(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest10(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray10(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray10(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit10(debit)).toBe(true);
    expect(isTransactionCredit10(credit)).toBe(true);
  });
});
