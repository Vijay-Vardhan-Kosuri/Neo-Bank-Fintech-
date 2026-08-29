
import type { PaginatedResponse, ListQueryParams, Money, CurrencyCode } from "@/shared/types";
import { apiGet, apiPost, apiPatch } from "./apiClient";

export interface InvestmentsItem01 {
  id: string; userId: string; status: string; amount?: Money; currency?: CurrencyCode;
  createdAt: string; updatedAt: string; metadata: Record<string, unknown>; [key: string]: unknown;
}
export interface InvestmentsCreateInput01 {
  amount?: number; currency?: CurrencyCode; description?: string; reference?: string; metadata?: Record<string, unknown>;
}
export interface InvestmentsFilter01 extends ListQueryParams {
  status?: string; minAmount?: number; maxAmount?: number; currency?: CurrencyCode;
}

const USE_MOCK = true;
const mockStore: InvestmentsItem01[] = [];

function ensureMockData(): void {
  if (mockStore.length > 0) return;
  for (let i = 1; i <= 30; i++) {
    mockStore.push({
      id: "investments-01-" + String(i).padStart(4, "0"), userId: "user-1",
      status: i % 5 === 0 ? "pending" : "active",
      amount: { amount: Math.round(Math.random() * 5000 * 100) / 100, currency: "USD" },
      currency: "USD", createdAt: new Date(Date.now() - i * 86400000).toISOString(),
      updatedAt: new Date().toISOString(), metadata: {},
      name: "Investments item " + i, description: "Production investments record " + i,
    });
  }
}

export async function fetchInvestmentsList01(params?: InvestmentsFilter01): Promise<PaginatedResponse<InvestmentsItem01>> {
  if (USE_MOCK) {
    ensureMockData();
    let data = [...mockStore];
    if (params?.search) {
      const q = params.search.toLowerCase();
      data = data.filter((x) => String(x.name || "").toLowerCase().includes(q) || String(x.description || "").toLowerCase().includes(q));
    }
    if (params?.status) data = data.filter((x) => x.status === params.status);
    data.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const page = params?.page ?? 1, pageSize = params?.pageSize ?? 25, start = (page - 1) * pageSize;
    const slice = data.slice(start, start + pageSize);
    return { data: slice, page, pageSize, totalItems: data.length, totalPages: Math.ceil(data.length / pageSize) || 1, hasNext: start + pageSize < data.length, hasPrev: page > 1 };
  }
  return apiGet(`/investments`, params as any);
}

export async function fetchInvestmentsById01(id: string): Promise<InvestmentsItem01> {
  if (USE_MOCK) { ensureMockData(); const item = mockStore.find((x) => x.id === id); if (!item) throw new Error("Not found"); return item; }
  return apiGet(`/investments/${id}`);
}

export async function createInvestments01(input: InvestmentsCreateInput01): Promise<InvestmentsItem01> {
  if (USE_MOCK) {
    ensureMockData();
    const item: InvestmentsItem01 = {
      id: "investments-01-" + crypto.randomUUID().slice(0, 8), userId: "user-1", status: "pending",
      amount: input.amount != null ? { amount: input.amount, currency: input.currency || "USD" } : undefined,
      currency: input.currency || "USD", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      metadata: input.metadata || {}, name: input.description || "New item", description: input.description, reference: input.reference,
    };
    mockStore.unshift(item); return item;
  }
  return apiPost(`/investments`, input);
}

export async function updateInvestments01(id: string, input: Partial<InvestmentsCreateInput01>): Promise<InvestmentsItem01> {
  if (USE_MOCK) {
    ensureMockData();
    const idx = mockStore.findIndex((x) => x.id === id);
    if (idx === -1) throw new Error("Not found");
    mockStore[idx] = { ...mockStore[idx], ...input, updatedAt: new Date().toISOString() };
    return mockStore[idx];
  }
  return apiPatch(`/investments/${id}`, input);
}

export function validateInvestmentsInput01(input: InvestmentsCreateInput01): string[] {
  const errors: string[] = [];
  if (input.amount != null && (input.amount <= 0 || !Number.isFinite(input.amount))) errors.push("Amount must be positive");
  if (input.amount != null && input.amount > 1_000_000) errors.push("Amount exceeds limit");
  if (input.description && input.description.length > 500) errors.push("Description too long");
  return errors;
}

export function summarizeInvestmentsList01(items: InvestmentsItem01[]) {
  let active = 0, pending = 0, totalAmount = 0;
  for (const item of items) {
    if (item.status === "active") active++;
    if (item.status === "pending") pending++;
    totalAmount += item.amount?.amount ?? 0;
  }
  return { total: items.length, active, pending, totalAmount };
}
