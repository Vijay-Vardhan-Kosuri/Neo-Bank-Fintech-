
import { describe, it, expect } from "vitest";
import {
  validateAmount13, validateCurrency13, maskAccountNumber13,
  estimateTransferFee13, calculateInterest13, paginateArray13,
  isTransactionDebit13, isTransactionCredit13,
} from "./fintechHelpers13";
import type { Transaction } from "../types";

describe("fintechHelpers13", () => {
  it("validates amount", () => {
    expect(validateAmount13(100)).toBe(true);
    expect(validateAmount13(-1)).toBe(false);
    expect(validateAmount13(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency13("USD")).toBe(true);
    expect(validateCurrency13("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber13("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee13(100, "internal")).toBe(0);
    expect(estimateTransferFee13(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest13(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray13(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray13(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit13(debit)).toBe(true);
    expect(isTransactionCredit13(credit)).toBe(true);
  });
});
