"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { companySchema } from "@/lib/validations/company";
import { revalidatePath } from "next/cache";
import { CompanyStatus } from "@prisma/client";
import type { CompanyInput } from "@/lib/validations/company";

export async function getCompanies(params?: {
  search?: string;
  status?: CompanyStatus;
  industryId?: string;
  ownerId?: string;
  page?: number;
  pageSize?: number;
}) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const {
    search,
    status,
    industryId,
    ownerId,
    page = 1,
    pageSize = 50,
  } = params ?? {};

  const where = {
    ...(search && {
      OR: [
        { name: { contains: search, mode: "insensitive" as const } },
        { city: { contains: search, mode: "insensitive" as const } },
        { country: { contains: search, mode: "insensitive" as const } },
      ],
    }),
    ...(status && { status }),
    ...(industryId && { industryId }),
    ...(ownerId && { ownerId }),
  };

  const [companies, total] = await Promise.all([
    prisma.company.findMany({
      where,
      include: {
        industry: true,
        subIndustry: true,
        owner: { select: { id: true, name: true, image: true } },
        stage: true,
        _count: { select: { contacts: true, activities: true, tasks: true } },
      },
      orderBy: { updatedAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.company.count({ where }),
  ]);

  return { companies, total, pages: Math.ceil(total / pageSize) };
}

export async function getCompanyById(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  return prisma.company.findUnique({
    where: { id },
    include: {
      industry: true,
      subIndustry: true,
      owner: { select: { id: true, name: true, image: true, email: true } },
      stage: true,
      contacts: {
        include: { owner: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      },
      activities: {
        include: { user: { select: { id: true, name: true, image: true } } },
        orderBy: { createdAt: "desc" },
        take: 20,
      },
      notes: {
        include: { author: { select: { id: true, name: true, image: true } } },
        orderBy: { createdAt: "desc" },
      },
      tasks: {
        include: { assignee: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      },
      deals: {
        include: { owner: { select: { id: true, name: true } } },
        orderBy: { createdAt: "desc" },
      },
      documents: { orderBy: { createdAt: "desc" } },
      meetings: {
        include: { creator: { select: { id: true, name: true } } },
        orderBy: { scheduledAt: "desc" },
      },
      leadScore: true,
      _count: { select: { contacts: true, activities: true } },
    },
  });
}

export async function createCompany(data: CompanyInput) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const parsed = companySchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  const { services, ...rest } = parsed.data;

  const company = await prisma.company.create({
    data: {
      ...rest,
      services: services ?? [],
      ownerId: rest.ownerId ?? session.user.id,
    },
  });

  await prisma.activity.create({
    data: {
      type: "STATUS_CHANGE",
      title: "Empresa creada",
      description: `La empresa "${company.name}" fue creada en el pipeline`,
      companyId: company.id,
      userId: session.user.id,
    },
  });

  revalidatePath("/companies");
  revalidatePath("/pipeline");
  return company;
}

export async function updateCompany(id: string, data: Partial<CompanyInput>) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const existing = await prisma.company.findUnique({ where: { id } });
  if (!existing) throw new Error("Empresa no encontrada");

  const statusChanged = data.status && data.status !== existing.status;

  const company = await prisma.company.update({
    where: { id },
    data: {
      ...data,
      ...(statusChanged && { stageEnteredAt: new Date() }),
    },
  });

  if (statusChanged) {
    await prisma.activity.create({
      data: {
        type: "STATUS_CHANGE",
        title: "Etapa actualizada",
        description: `Movida a "${data.status}"`,
        companyId: id,
        userId: session.user.id,
      },
    });
  }

  revalidatePath(`/companies/${id}`);
  revalidatePath("/companies");
  revalidatePath("/pipeline");
  return company;
}

export async function deleteCompany(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  await prisma.company.delete({ where: { id } });
  revalidatePath("/companies");
  revalidatePath("/pipeline");
}

export async function updateCompanyStage(id: string, status: CompanyStatus) {
  return updateCompany(id, { status });
}
