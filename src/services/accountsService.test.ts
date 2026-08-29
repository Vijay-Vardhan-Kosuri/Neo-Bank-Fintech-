
import { describe, it, expect } from "vitest";
import { fetchAccounts, fetchAccount } from "./accountsService";

describe("accountsService", () => {
  it("fetches accounts list", async () => {
    const result = await fetchAccounts({ pageSize: 10 });
    expect(result.data.length).toBeGreaterThan(0);
    expect(result.page).toBe(1);
    expect(result.totalItems).toBeGreaterThan(0);
  });
  it("fetches single account", async () => {
    const account = await fetchAccount("acc-001");
    expect(account.id).toBe("acc-001");
    expect(account.balance).toBeDefined();
  });
  it("filters by search", async () => {
    const result = await fetchAccounts({ search: "Savings" });
    expect(result.data.every((a) => a.name.includes("Savings") || a.nickname?.includes("Emergency"))).toBe(true);
  });
});
