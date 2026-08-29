
import { describe, it, expect } from "vitest";
import {
  validateAmount06, validateCurrency06, maskAccountNumber06,
  estimateTransferFee06, calculateInterest06, paginateArray06,
  isTransactionDebit06, isTransactionCredit06,
} from "./fintechHelpers06";
import type { Transaction } from "../types";

describe("fintechHelpers06", () => {
  it("validates amount", () => {
    expect(validateAmount06(100)).toBe(true);
    expect(validateAmount06(-1)).toBe(false);
    expect(validateAmount06(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency06("USD")).toBe(true);
    expect(validateCurrency06("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber06("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee06(100, "internal")).toBe(0);
    expect(estimateTransferFee06(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest06(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray06(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray06(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit06(debit)).toBe(true);
    expect(isTransactionCredit06(credit)).toBe(true);
  });
});
