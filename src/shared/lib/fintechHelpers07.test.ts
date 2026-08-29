
import { describe, it, expect } from "vitest";
import {
  validateAmount07, validateCurrency07, maskAccountNumber07,
  estimateTransferFee07, calculateInterest07, paginateArray07,
  isTransactionDebit07, isTransactionCredit07,
} from "./fintechHelpers07";
import type { Transaction } from "../types";

describe("fintechHelpers07", () => {
  it("validates amount", () => {
    expect(validateAmount07(100)).toBe(true);
    expect(validateAmount07(-1)).toBe(false);
    expect(validateAmount07(0)).toBe(false);
  });
  it("validates currency", () => {
    expect(validateCurrency07("USD")).toBe(true);
    expect(validateCurrency07("XXX")).toBe(false);
  });
  it("masks account number", () => {
    expect(maskAccountNumber07("1234567890")).toContain("7890");
  });
  it("estimates transfer fee", () => {
    expect(estimateTransferFee07(100, "internal")).toBe(0);
    expect(estimateTransferFee07(100, "swift")).toBeGreaterThan(0);
  });
  it("calculates interest", () => {
    const interest = calculateInterest07(10000, 5, 365);
    expect(interest).toBeCloseTo(500, 0);
  });
  it("paginates array", () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(paginateArray07(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginateArray07(items, 2, 3)).toEqual([4, 5, 6]);
  });
  it("detects debit/credit", () => {
    const debit = { amount: { amount: -50, currency: "USD" }, type: "debit" } as Transaction;
    const credit = { amount: { amount: 100, currency: "USD" }, type: "credit" } as Transaction;
    expect(isTransactionDebit07(debit)).toBe(true);
    expect(isTransactionCredit07(credit)).toBe(true);
  });
});
