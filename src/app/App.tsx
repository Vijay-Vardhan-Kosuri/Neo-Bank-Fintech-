import { Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { DashboardPage } from "@/features/dashboard/DashboardPage";
import { AccountsPage } from "@/features/accounts/AccountsPage";
import { TransactionsPage } from "@/features/transactions/TransactionsPage";
import { PaymentsPage } from "@/features/payments/PaymentsPage";
import { CardsPage } from "@/features/cards/CardsPage";
import { InvestmentsPage } from "@/features/investments/InvestmentsPage";
import { LoansPage } from "@/features/loans/LoansPage";
import { AnalyticsPage } from "@/features/analytics/AnalyticsPage";
import { SettingsPage } from "@/features/settings/SettingsPage";
import { CompliancePage } from "@/features/compliance/CompliancePage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="accounts" element={<AccountsPage />} />
        <Route path="transactions" element={<TransactionsPage />} />
        <Route path="payments/*" element={<PaymentsPage />} />
        <Route path="cards/*" element={<CardsPage />} />
        <Route path="investments/*" element={<InvestmentsPage />} />
        <Route path="loans/*" element={<LoansPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="settings/*" element={<SettingsPage />} />
        <Route path="compliance/*" element={<CompliancePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
