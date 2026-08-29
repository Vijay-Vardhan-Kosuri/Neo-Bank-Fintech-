
import { describe, it, expect } from "vitest";
import {
  validateAmount01, validateCurrency01, maskAccountNumber01,
  estimateTransferFee01, calculateInterest01, paginateArray01,
  isTransactionDebit01, isTransactionCredit01,
} from "./fintechHelpers01";
import type { Transaction } from "../types";

describe("fintechHelpers01", () => {
  it("validates amount", () => {
    expect(validateAmount01(100)).toBe(true);
    expect(validateAmount01(-1)).toBe(false);
    expect(validateAmount01(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency01("USD")).toBe(true);
    expect(validateCurrency01("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber01("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee01(100, "internal")).toBe(0);
    expect(estimateTransferFee01(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest01(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray01(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray01(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit01(debit)).toBe(true);
    expect(isTransactionCredit01(credit)).toBe(true);
  });
});
