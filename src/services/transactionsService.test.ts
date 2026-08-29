
import { describe, it, expect } from "vitest";
import { fetchTransactions } from "./transactionsService";

describe("transactionsService", () => {
  it("fetches transactions", async () => {
    const result = await fetchTransactions(undefined, { pageSize: 10 });
    expect(result.data.length).toBeGreaterThan(0);
    expect(result.totalItems).toBeGreaterThan(10);
  });
  it("paginates correctly", async () => {
    const page1 = await fetchTransactions(undefined, { page: 1, pageSize: 5 });
    const page2 = await fetchTransactions(undefined, { page: 2, pageSize: 5 });
    expect(page1.data[0].id).not.toBe(page2.data[0].id);
  });
});
