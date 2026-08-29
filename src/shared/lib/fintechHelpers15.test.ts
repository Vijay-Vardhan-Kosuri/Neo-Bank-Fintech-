
import { describe, it, expect } from "vitest";
import {
  validateAmount15, validateCurrency15, maskAccountNumber15,
  estimateTransferFee15, calculateInterest15, paginateArray15,
  isTransactionDebit15, isTransactionCredit15,
} from "./fintechHelpers15";
import type { Transaction } from "../types";

describe("fintechHelpers15", () => {
  it("validates amount", () => {
    expect(validateAmount15(100)).toBe(true);
    expect(validateAmount15(-1)).toBe(false);
    expect(validateAmount15(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency15("USD")).toBe(true);
    expect(validateCurrency15("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber15("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee15(100, "internal")).toBe(0);
    expect(estimateTransferFee15(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest15(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray15(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray15(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit15(debit)).toBe(true);
    expect(isTransactionCredit15(credit)).toBe(true);
  });
});
