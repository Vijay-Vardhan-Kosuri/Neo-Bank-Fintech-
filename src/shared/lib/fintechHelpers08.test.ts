
import { describe, it, expect } from "vitest";
import {
  validateAmount08, validateCurrency08, maskAccountNumber08,
  estimateTransferFee08, calculateInterest08, paginateArray08,
  isTransactionDebit08, isTransactionCredit08,
} from "./fintechHelpers08";
import type { Transaction } from "../types";

describe("fintechHelpers08", () => {
  it("validates amount", () => {
    expect(validateAmount08(100)).toBe(true);
    expect(validateAmount08(-1)).toBe(false);
    expect(validateAmount08(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency08("USD")).toBe(true);
    expect(validateCurrency08("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber08("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee08(100, "internal")).toBe(0);
    expect(estimateTransferFee08(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest08(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray08(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray08(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit08(debit)).toBe(true);
    expect(isTransactionCredit08(credit)).toBe(true);
  });
});
