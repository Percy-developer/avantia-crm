import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { SettingsClient } from "@/components/settings/settings-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Configuración" };

export default async function SettingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const [users, stages, industries] = await Promise.all([
    prisma.user.findMany({ orderBy: { createdAt: "asc" } }),
    prisma.pipelineStage.findMany({ orderBy: { order: "asc" } }),
    prisma.industry.findMany({
      include: { subIndustries: true },
      orderBy: { name: "asc" },
    }),
  ]);

  return (
    <SettingsClient
      users={users}
      stages={stages}
      industries={industries}
      currentUserRole={session.user.role as string}
    />
  );
}
