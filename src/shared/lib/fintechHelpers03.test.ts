
import { describe, it, expect } from "vitest";
import {
  validateAmount03, validateCurrency03, maskAccountNumber03,
  estimateTransferFee03, calculateInterest03, paginateArray03,
  isTransactionDebit03, isTransactionCredit03,
} from "./fintechHelpers03";
import type { Transaction } from "../types";

describe("fintechHelpers03", () => {
  it("validates amount", () => {
    expect(validateAmount03(100)).toBe(true);
    expect(validateAmount03(-1)).toBe(false);
    expect(validateAmount03(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency03("USD")).toBe(true);
    expect(validateCurrency03("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber03("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee03(100, "internal")).toBe(0);
    expect(estimateTransferFee03(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest03(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray03(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray03(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit03(debit)).toBe(true);
    expect(isTransactionCredit03(credit)).toBe(true);
  });
});
