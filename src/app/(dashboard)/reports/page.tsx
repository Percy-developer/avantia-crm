import { getDashboardStats } from "@/server/actions/dashboard";
import { ReportsClient } from "@/components/reports/reports-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Reportes" };

export default async function ReportsPage() {
  const stats = await getDashboardStats();
  return <ReportsClient stats={stats} />;
}
