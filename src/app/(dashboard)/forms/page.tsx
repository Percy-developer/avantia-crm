import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { FormsClient } from "@/components/forms/forms-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Formularios" };

export default async function FormsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const formResponses = await prisma.formResponse.findMany({
    include: { company: { select: { id: true, name: true } } },
    orderBy: { createdAt: "desc" },
  });

  return <FormsClient initialResponses={formResponses} />;
}
