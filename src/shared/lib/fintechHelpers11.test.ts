
import { describe, it, expect } from "vitest";
import {
  validateAmount11, validateCurrency11, maskAccountNumber11,
  estimateTransferFee11, calculateInterest11, paginateArray11,
  isTransactionDebit11, isTransactionCredit11,
} from "./fintechHelpers11";
import type { Transaction } from "../types";

describe("fintechHelpers11", () => {
  it("validates amount", () => {
    expect(validateAmount11(100)).toBe(true);
    expect(validateAmount11(-1)).toBe(false);
    expect(validateAmount11(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency11("USD")).toBe(true);
    expect(validateCurrency11("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber11("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee11(100, "internal")).toBe(0);
    expect(estimateTransferFee11(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest11(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray11(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray11(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit11(debit)).toBe(true);
    expect(isTransactionCredit11(credit)).toBe(true);
  });
});
