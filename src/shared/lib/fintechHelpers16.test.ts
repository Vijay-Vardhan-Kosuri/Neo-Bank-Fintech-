
import { describe, it, expect } from "vitest";
import {
  validateAmount16, validateCurrency16, maskAccountNumber16,
  estimateTransferFee16, calculateInterest16, paginateArray16,
  isTransactionDebit16, isTransactionCredit16,
} from "./fintechHelpers16";
import type { Transaction } from "../types";

describe("fintechHelpers16", () => {
  it("validates amount", () => {
    expect(validateAmount16(100)).toBe(true);
    expect(validateAmount16(-1)).toBe(false);
    expect(validateAmount16(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency16("USD")).toBe(true);
    expect(validateCurrency16("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber16("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee16(100, "internal")).toBe(0);
    expect(estimateTransferFee16(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest16(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray16(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray16(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit16(debit)).toBe(true);
    expect(isTransactionCredit16(credit)).toBe(true);
  });
});
