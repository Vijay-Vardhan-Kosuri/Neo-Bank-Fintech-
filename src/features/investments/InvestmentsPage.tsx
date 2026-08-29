import { Card, Button } from "@/shared/ui";

export function InvestmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Investments</h1>
          <p className="text-sm text-slate-500">Manage your investments activity and settings.</p>
        </div>
        <Button>New Action</Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <Card key={i} title={`Investments Item ${i}`} description="Detailed view and controls.">
            <p className="text-sm text-slate-600">
              Comprehensive investments management including creation, monitoring, reporting and compliance controls for a modern neobank.
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
