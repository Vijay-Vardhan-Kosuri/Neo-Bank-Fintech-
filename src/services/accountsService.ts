import type { Account, PaginatedResponse, ListQueryParams } from "@/shared/types";
import { mockAccounts } from "@/mocks/accounts";

export async function fetchAccounts(params?: ListQueryParams): Promise<PaginatedResponse<Account>> {
  let data = [...mockAccounts];
  if (params?.search) {
    const q = params.search.toLowerCase();
    data = data.filter(a => a.name.toLowerCase().includes(q) || a.nickname?.toLowerCase().includes(q));
  }
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 20;
  const start = (page - 1) * pageSize;
  const slice = data.slice(start, start + pageSize);
  return {
    data: slice, page, pageSize, totalItems: data.length,
    totalPages: Math.ceil(data.length / pageSize),
    hasNext: start + pageSize < data.length, hasPrev: page > 1,
  };
}

export async function fetchAccount(id: string): Promise<Account> {
  const a = mockAccounts.find(x => x.id === id);
  if (!a) throw new Error("Account not found");
  return a;
}
