import type { Transaction, PaginatedResponse, ListQueryParams } from "@/shared/types";
import { mockTransactions } from "@/mocks/transactions";

export async function fetchTransactions(accountId?: string, params?: ListQueryParams): Promise<PaginatedResponse<Transaction>> {
  let data = accountId ? mockTransactions.filter(t => t.accountId === accountId) : [...mockTransactions];
  if (params?.search) {
    const q = params.search.toLowerCase();
    data = data.filter(t => t.description.toLowerCase().includes(q) || t.merchantName?.toLowerCase().includes(q));
  }
  if (params?.status) data = data.filter(t => t.status === params.status);
  data.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 50;
  const start = (page - 1) * pageSize;
  const slice = data.slice(start, start + pageSize);
  return {
    data: slice, page, pageSize, totalItems: data.length,
    totalPages: Math.ceil(data.length / pageSize),
    hasNext: start + pageSize < data.length, hasPrev: page > 1,
  };
}
