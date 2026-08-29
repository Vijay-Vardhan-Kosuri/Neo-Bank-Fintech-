
import { describe, it, expect } from "vitest";
import { formatMoney, createMoney, addMoney, subtractMoney, isPositive, isNegative } from "./money";

describe("money utils", () => {
  it("formats USD correctly", () => {
    expect(formatMoney({ amount: 1234.5, currency: "USD" })).toContain("1,234.50");
  });
  it("creates money object", () => {
    const m = createMoney(100, "EUR");
    expect(m.amount).toBe(100);
    expect(m.currency).toBe("EUR");
  });
  it("adds same currency", () => {
    const a = createMoney(50, "USD");
    const b = createMoney(25, "USD");
    expect(addMoney(a, b).amount).toBe(75);
  });
  it("subtracts same currency", () => {
    const a = createMoney(100, "USD");
    const b = createMoney(40, "USD");
    expect(subtractMoney(a, b).amount).toBe(60);
  });
  it("detects positive and negative", () => {
    expect(isPositive(createMoney(10, "USD"))).toBe(true);
    expect(isNegative(createMoney(-5, "USD"))).toBe(true);
  });
  it("throws on currency mismatch", () => {
    expect(() => addMoney(createMoney(1, "USD"), createMoney(1, "EUR"))).toThrow();
  });
});
