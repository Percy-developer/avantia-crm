import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ActivitiesClient } from "@/components/activities/activities-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Actividades" };

export default async function ActivitiesPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const activities = await prisma.activity.findMany({
    include: {
      company: { select: { id: true, name: true } },
      contact: { select: { id: true, firstName: true, lastName: true } },
      user: { select: { id: true, name: true, image: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return <ActivitiesClient activities={activities} />;
}
