import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, Input, Badge, Spinner, Button } from "@/shared/ui";
import { formatMoney, formatDateTime } from "@/shared/utils";
import { fetchTransactions } from "@/services/transactionsService";

export function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const { data, isLoading } = useQuery({
    queryKey: ["transactions", search, page],
    queryFn: () => fetchTransactions(undefined, { search: search || undefined, page, pageSize: 25 }),
  });
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Transactions</h1>
        <p className="text-sm text-slate-500">Full history of your financial activity.</p>
      </div>
      <div className="max-w-sm">
        <Input placeholder="Search by description, merchant..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
      </div>
      <Card padding={false}>
        {isLoading ? <div className="flex justify-center py-20"><Spinner className="h-8 w-8" /></div> : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-slate-100 bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Date</th>
                    <th className="px-5 py-3 font-medium">Description</th>
                    <th className="px-5 py-3 font-medium">Category</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(data?.data ?? []).map((tx) => (
                    <tr key={tx.id} className="hover:bg-slate-50">
                      <td className="whitespace-nowrap px-5 py-3 text-slate-500">{formatDateTime(tx.createdAt)}</td>
                      <td className="px-5 py-3"><p className="font-medium">{tx.merchantName || tx.description}</p></td>
                      <td className="px-5 py-3 capitalize text-slate-500">{tx.merchantCategory || "—"}</td>
                      <td className="px-5 py-3"><Badge variant={tx.status === "completed" ? "success" : tx.status === "failed" ? "danger" : "warning"}>{tx.status}</Badge></td>
                      <td className={`whitespace-nowrap px-5 py-3 text-right font-semibold tabular-nums ${tx.amount.amount >= 0 ? "text-emerald-600" : ""}`}>{formatMoney(tx.amount)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3">
              <p className="text-sm text-slate-500">Page {data?.page} of {data?.totalPages} · {data?.totalItems} total</p>
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" disabled={!data?.hasPrev} onClick={() => setPage((p) => p - 1)}>Previous</Button>
                <Button variant="secondary" size="sm" disabled={!data?.hasNext} onClick={() => setPage((p) => p + 1)}>Next</Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}
