
import { describe, it, expect } from "vitest";
import { formatDate, formatDateTime, getDateRange } from "./date";

describe("date utils", () => {
  it("formats date", () => {
    const result = formatDate("2025-08-15T12:00:00Z");
    expect(result).toContain("2025");
  });
  it("formats datetime", () => {
    const result = formatDateTime("2025-08-15T12:30:00Z");
    expect(typeof result).toBe("string");
  });
  it("returns date range for 30d", () => {
    const { from, to } = getDateRange("30d");
    expect(to.getTime()).toBeGreaterThan(from.getTime());
  });
});
