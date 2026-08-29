
import { describe, it, expect } from "vitest";
import {
  validateAmount18, validateCurrency18, maskAccountNumber18,
  estimateTransferFee18, calculateInterest18, paginateArray18,
  isTransactionDebit18, isTransactionCredit18,
} from "./fintechHelpers18";
import type { Transaction } from "../types";

describe("fintechHelpers18", () => {
  it("validates amount", () => {
    expect(validateAmount18(100)).toBe(true);
    expect(validateAmount18(-1)).toBe(false);
    expect(validateAmount18(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency18("USD")).toBe(true);
    expect(validateCurrency18("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber18("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee18(100, "internal")).toBe(0);
    expect(estimateTransferFee18(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest18(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray18(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray18(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit18(debit)).toBe(true);
    expect(isTransactionCredit18(credit)).toBe(true);
  });
});
