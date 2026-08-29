import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Card, Button, Input, Badge, Spinner } from "@/shared/ui";
import { formatMoney } from "@/shared/utils";
import { fetchAccounts } from "@/services/accountsService";

export function AccountsPage() {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useQuery({
    queryKey: ["accounts", search],
    queryFn: () => fetchAccounts({ search: search || undefined, pageSize: 50 }),
  });
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Accounts</h1>
          <p className="text-sm text-slate-500">Manage your bank accounts and balances.</p>
        </div>
        <Button>Open Account</Button>
      </div>
      <div className="max-w-sm"><Input placeholder="Search accounts..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      {isLoading ? <div className="flex justify-center py-20"><Spinner className="h-8 w-8" /></div> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {(data?.data ?? []).map((account) => (
            <Link key={account.id} to={`/accounts/${account.id}`}>
              <Card className="transition hover:shadow-md hover:border-brand-200">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold">{account.nickname || account.name}</p>
                    <p className="text-xs text-slate-500 capitalize">{account.type.replace("_", " ")}</p>
                  </div>
                  <Badge variant={account.status === "active" ? "success" : "warning"}>{account.status}</Badge>
                </div>
                <p className="mt-4 text-2xl font-bold tabular-nums">{formatMoney(account.balance)}</p>
                <p className="mt-1 text-xs text-slate-500">Available: {formatMoney(account.availableBalance)}</p>
                {account.iban && <p className="mt-3 font-mono text-xs text-slate-400">{account.iban}</p>}
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
