
import { describe, it, expect } from "vitest";
import {
  validateAmount17, validateCurrency17, maskAccountNumber17,
  estimateTransferFee17, calculateInterest17, paginateArray17,
  isTransactionDebit17, isTransactionCredit17,
} from "./fintechHelpers17";
import type { Transaction } from "../types";

describe("fintechHelpers17", () => {
  it("validates amount", () => {
    expect(validateAmount17(100)).toBe(true);
    expect(validateAmount17(-1)).toBe(false);
    expect(validateAmount17(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency17("USD")).toBe(true);
    expect(validateCurrency17("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber17("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee17(100, "internal")).toBe(0);
    expect(estimateTransferFee17(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest17(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray17(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray17(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit17(debit)).toBe(true);
    expect(isTransactionCredit17(credit)).toBe(true);
  });
});
