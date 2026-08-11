"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { dealSchema } from "@/lib/validations/deal";
import { revalidatePath } from "next/cache";
import type { DealInput } from "@/lib/validations/deal";

export async function getDeals(params?: { companyId?: string; status?: string }) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  return prisma.deal.findMany({
    where: {
      ...(params?.companyId && { companyId: params.companyId }),
      ...(params?.status && { status: params.status as never }),
    },
    include: {
      company: { select: { id: true, name: true } },
      owner: { select: { id: true, name: true } },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function createDeal(data: DealInput) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const parsed = dealSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  const deal = await prisma.deal.create({
    data: {
      ...parsed.data,
      expectedCloseDate: parsed.data.expectedCloseDate
        ? new Date(parsed.data.expectedCloseDate)
        : undefined,
      ownerId: parsed.data.ownerId ?? session.user.id,
    },
  });

  revalidatePath("/deals");
  if (deal.companyId) revalidatePath(`/companies/${deal.companyId}`);
  return deal;
}

export async function updateDeal(id: string, data: Partial<DealInput>) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const deal = await prisma.deal.update({
    where: { id },
    data: {
      ...data,
      expectedCloseDate: data.expectedCloseDate
        ? new Date(data.expectedCloseDate)
        : undefined,
    },
  });

  revalidatePath("/deals");
  return deal;
}

export async function deleteDeal(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  await prisma.deal.delete({ where: { id } });
  revalidatePath("/deals");
}
