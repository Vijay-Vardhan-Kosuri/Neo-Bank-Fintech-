
import { describe, it, expect } from "vitest";
import {
  validateAmount02, validateCurrency02, maskAccountNumber02,
  estimateTransferFee02, calculateInterest02, paginateArray02,
  isTransactionDebit02, isTransactionCredit02,
} from "./fintechHelpers02";
import type { Transaction } from "../types";

describe("fintechHelpers02", () => {
  it("validates amount", () => {
    expect(validateAmount02(100)).toBe(true);
    expect(validateAmount02(-1)).toBe(false);
    expect(validateAmount02(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency02("USD")).toBe(true);
    expect(validateCurrency02("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber02("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee02(100, "internal")).toBe(0);
    expect(estimateTransferFee02(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest02(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray02(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray02(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit02(debit)).toBe(true);
    expect(isTransactionCredit02(credit)).toBe(true);
  });
});
