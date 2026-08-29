
import { describe, it, expect } from "vitest";
import { SUPPORTED_CURRENCIES, ACCOUNT_TYPES, ERROR_MESSAGES, DEFAULT_PAGE_SIZE } from "./constants";

describe("constants", () => {
  it("has supported currencies", () => {
    expect(SUPPORTED_CURRENCIES).toContain("USD");
    expect(SUPPORTED_CURRENCIES.length).toBeGreaterThan(5);
  });
  it("has account types", () => {
    expect(ACCOUNT_TYPES).toContain("checking");
  });
  it("has error messages", () => {
    expect(ERROR_MESSAGES.NETWORK).toBeTruthy();
  });
  it("default page size is positive", () => {
    expect(DEFAULT_PAGE_SIZE).toBeGreaterThan(0);
  });
});
