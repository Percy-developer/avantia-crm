import { getDashboardStats } from "@/server/actions/dashboard";
import { DashboardClient } from "@/components/dashboard/dashboard-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const stats = await getDashboardStats();
  return <DashboardClient stats={stats} />;
}
