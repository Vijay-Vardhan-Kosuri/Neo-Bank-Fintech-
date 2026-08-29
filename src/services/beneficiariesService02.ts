
import type { PaginatedResponse, ListQueryParams, Money, CurrencyCode } from "@/shared/types";
import { apiGet, apiPost, apiPatch } from "./apiClient";

export interface BeneficiariesItem02 {
  id: string; userId: string; status: string; amount?: Money; currency?: CurrencyCode;
  createdAt: string; updatedAt: string; metadata: Record<string, unknown>; [key: string]: unknown;
}
export interface BeneficiariesCreateInput02 {
  amount?: number; currency?: CurrencyCode; description?: string; reference?: string; metadata?: Record<string, unknown>;
}
export interface BeneficiariesFilter02 extends ListQueryParams {
  status?: string; minAmount?: number; maxAmount?: number; currency?: CurrencyCode;
}

const USE_MOCK = true;
const mockStore: BeneficiariesItem02[] = [];

function ensureMockData(): void {
  if (mockStore.length > 0) return;
  for (let i = 1; i <= 30; i++) {
    mockStore.push({
      id: "beneficiaries-02-" + String(i).padStart(4, "0"), userId: "user-1",
      status: i % 5 === 0 ? "pending" : "active",
      amount: { amount: Math.round(Math.random() * 5000 * 100) / 100, currency: "USD" },
      currency: "USD", createdAt: new Date(Date.now() - i * 86400000).toISOString(),
      updatedAt: new Date().toISOString(), metadata: {},
      name: "Beneficiaries item " + i, description: "Production beneficiaries record " + i,
    });
  }
}

export async function fetchBeneficiariesList02(params?: BeneficiariesFilter02): Promise<PaginatedResponse<BeneficiariesItem02>> {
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
  return apiGet(`/beneficiaries`, params as any);
}

export async function fetchBeneficiariesById02(id: string): Promise<BeneficiariesItem02> {
  if (USE_MOCK) { ensureMockData(); const item = mockStore.find((x) => x.id === id); if (!item) throw new Error("Not found"); return item; }
  return apiGet(`/beneficiaries/${id}`);
}

export async function createBeneficiaries02(input: BeneficiariesCreateInput02): Promise<BeneficiariesItem02> {
  if (USE_MOCK) {
    ensureMockData();
    const item: BeneficiariesItem02 = {
      id: "beneficiaries-02-" + crypto.randomUUID().slice(0, 8), userId: "user-1", status: "pending",
      amount: input.amount != null ? { amount: input.amount, currency: input.currency || "USD" } : undefined,
      currency: input.currency || "USD", createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
      metadata: input.metadata || {}, name: input.description || "New item", description: input.description, reference: input.reference,
    };
    mockStore.unshift(item); return item;
  }
  return apiPost(`/beneficiaries`, input);
}

export async function updateBeneficiaries02(id: string, input: Partial<BeneficiariesCreateInput02>): Promise<BeneficiariesItem02> {
  if (USE_MOCK) {
    ensureMockData();
    const idx = mockStore.findIndex((x) => x.id === id);
    if (idx === -1) throw new Error("Not found");
    mockStore[idx] = { ...mockStore[idx], ...input, updatedAt: new Date().toISOString() };
    return mockStore[idx];
  }
  return apiPatch(`/beneficiaries/${id}`, input);
}

export function validateBeneficiariesInput02(input: BeneficiariesCreateInput02): string[] {
  const errors: string[] = [];
  if (input.amount != null && (input.amount <= 0 || !Number.isFinite(input.amount))) errors.push("Amount must be positive");
  if (input.amount != null && input.amount > 1_000_000) errors.push("Amount exceeds limit");
  if (input.description && input.description.length > 500) errors.push("Description too long");
  return errors;
}

export function summarizeBeneficiariesList02(items: BeneficiariesItem02[]) {
  let active = 0, pending = 0, totalAmount = 0;
  for (const item of items) {
    if (item.status === "active") active++;
    if (item.status === "pending") pending++;
    totalAmount += item.amount?.amount ?? 0;
  }
  return { total: items.length, active, pending, totalAmount };
}
