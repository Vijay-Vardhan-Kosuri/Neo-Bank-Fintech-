
import { describe, it, expect } from "vitest";
import {
  validateAmount05, validateCurrency05, maskAccountNumber05,
  estimateTransferFee05, calculateInterest05, paginateArray05,
  isTransactionDebit05, isTransactionCredit05,
} from "./fintechHelpers05";
import type { Transaction } from "../types";

describe("fintechHelpers05", () => {
  it("validates amount", () => {
    expect(validateAmount05(100)).toBe(true);
    expect(validateAmount05(-1)).toBe(false);
    expect(validateAmount05(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency05("USD")).toBe(true);
    expect(validateCurrency05("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber05("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee05(100, "internal")).toBe(0);
    expect(estimateTransferFee05(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest05(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray05(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray05(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit05(debit)).toBe(true);
    expect(isTransactionCredit05(credit)).toBe(true);
  });
});
