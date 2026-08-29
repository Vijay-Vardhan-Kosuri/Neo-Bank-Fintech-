
import { describe, it, expect } from "vitest";
import {
  validateAmount14, validateCurrency14, maskAccountNumber14,
  estimateTransferFee14, calculateInterest14, paginateArray14,
  isTransactionDebit14, isTransactionCredit14,
} from "./fintechHelpers14";
import type { Transaction } from "../types";

describe("fintechHelpers14", () => {
  it("validates amount", () => {
    expect(validateAmount14(100)).toBe(true);
    expect(validateAmount14(-1)).toBe(false);
    expect(validateAmount14(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency14("USD")).toBe(true);
    expect(validateCurrency14("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber14("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee14(100, "internal")).toBe(0);
    expect(estimateTransferFee14(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest14(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray14(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray14(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit14(debit)).toBe(true);
    expect(isTransactionCredit14(credit)).toBe(true);
  });
});
