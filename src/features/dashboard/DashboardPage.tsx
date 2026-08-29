import { useQuery } from "@tanstack/react-query";
import { Card, Badge, Spinner } from "@/shared/ui";
import { formatMoney, formatRelative } from "@/shared/utils";
import { fetchAccounts } from "@/services/accountsService";
import { fetchTransactions } from "@/services/transactionsService";
import { Link } from "react-router-dom";

export function DashboardPage() {
  const { data: accountsData, isLoading: aLoad } = useQuery({ queryKey: ["accounts"], queryFn: () => fetchAccounts({ pageSize: 10 }) });
  const { data: txData, isLoading: tLoad } = useQuery({ queryKey: ["tx-recent"], queryFn: () => fetchTransactions(undefined, { pageSize: 8 }) });
  const accounts = accountsData?.data ?? [];
  const total = accounts.reduce((s, a) => (a.currency === "USD" ? s + a.balance.amount : s), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-slate-500">Welcome back. Here is your financial overview.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card padding={false}><div className="p-5"><p className="text-sm text-slate-500">Total Balance (USD)</p><p className="mt-1 text-2xl font-semibold">{formatMoney({ amount: total, currency: "USD" })}</p></div></Card>
        <Card padding={false}><div className="p-5"><p className="text-sm text-slate-500">Active Accounts</p><p className="mt-1 text-2xl font-semibold">{accounts.length}</p></div></Card>
        <Card padding={false}><div className="p-5"><p className="text-sm text-slate-500">This Month Inflow</p><p className="mt-1 text-2xl font-semibold text-emerald-600">+$12,450.00</p></div></Card>
        <Card padding={false}><div className="p-5"><p className="text-sm text-slate-500">This Month Outflow</p><p className="mt-1 text-2xl font-semibold text-red-600">-$8,230.40</p></div></Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="Recent Transactions" action={<Link to="/transactions" className="text-sm text-brand-600 hover:underline">View all</Link>}>
            {tLoad ? <div className="flex justify-center py-12"><Spinner /></div> : (
              <ul className="divide-y divide-slate-100">
                {(txData?.data ?? []).map((tx) => (
                  <li key={tx.id} className="flex items-center justify-between py-3">
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{tx.merchantName || tx.description}</p>
                      <p className="text-xs text-slate-500">{formatRelative(tx.createdAt)}</p>
                    </div>
                    <div className="ml-4 flex items-center gap-3">
                      <Badge variant={tx.status === "completed" ? "success" : tx.status === "failed" ? "danger" : "warning"}>{tx.status}</Badge>
                      <span className={`text-sm font-semibold tabular-nums ${tx.amount.amount >= 0 ? "text-emerald-600" : ""}`}>{formatMoney(tx.amount)}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
        <Card title="Accounts" action={<Link to="/accounts" className="text-sm text-brand-600 hover:underline">View all</Link>}>
          {aLoad ? <div className="flex justify-center py-8"><Spinner /></div> : (
            <ul className="divide-y divide-slate-100">
              {accounts.map((acc) => (
                <li key={acc.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium">{acc.nickname || acc.name}</p>
                    <p className="text-xs text-slate-500">{acc.type} · {acc.currency}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold">{formatMoney(acc.balance)}</p>
                    <Badge variant={acc.status === "active" ? "success" : "warning"} className="mt-0.5">{acc.status}</Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
