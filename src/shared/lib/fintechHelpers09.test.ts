
import { describe, it, expect } from "vitest";
import {
  validateAmount09, validateCurrency09, maskAccountNumber09,
  estimateTransferFee09, calculateInterest09, paginateArray09,
  isTransactionDebit09, isTransactionCredit09,
} from "./fintechHelpers09";
import type { Transaction } from "../types";

describe("fintechHelpers09", () => {
  it("validates amount", () => {
    expect(validateAmount09(100)).toBe(true);
    expect(validateAmount09(-1)).toBe(false);
    expect(validateAmount09(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency09("USD")).toBe(true);
    expect(validateCurrency09("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber09("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee09(100, "internal")).toBe(0);
    expect(estimateTransferFee09(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest09(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray09(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray09(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit09(debit)).toBe(true);
    expect(isTransactionCredit09(credit)).toBe(true);
  });
});
