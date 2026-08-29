
import { describe, it, expect } from "vitest";
import {
  validateAmount12, validateCurrency12, maskAccountNumber12,
  estimateTransferFee12, calculateInterest12, paginateArray12,
  isTransactionDebit12, isTransactionCredit12,
} from "./fintechHelpers12";
import type { Transaction } from "../types";

describe("fintechHelpers12", () => {
  it("validates amount", () => {
    expect(validateAmount12(100)).toBe(true);
    expect(validateAmount12(-1)).toBe(false);
    expect(validateAmount12(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency12("USD")).toBe(true);
    expect(validateCurrency12("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber12("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee12(100, "internal")).toBe(0);
    expect(estimateTransferFee12(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest12(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray12(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray12(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit12(debit)).toBe(true);
    expect(isTransactionCredit12(credit)).toBe(true);
  });
});
