"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { contactSchema } from "@/lib/validations/contact";
import { revalidatePath } from "next/cache";
import type { ContactInput } from "@/lib/validations/contact";

export async function getContacts(params?: {
  search?: string;
  companyId?: string;
  page?: number;
  pageSize?: number;
}) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const { search, companyId, page = 1, pageSize = 50 } = params ?? {};

  const where = {
    ...(search && {
      OR: [
        { firstName: { contains: search, mode: "insensitive" as const } },
        { lastName: { contains: search, mode: "insensitive" as const } },
        { email: { contains: search, mode: "insensitive" as const } },
        { position: { contains: search, mode: "insensitive" as const } },
      ],
    }),
    ...(companyId && { companyId }),
  };

  const [contacts, total] = await Promise.all([
    prisma.contact.findMany({
      where,
      include: {
        company: { select: { id: true, name: true } },
        owner: { select: { id: true, name: true } },
      },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.contact.count({ where }),
  ]);

  return { contacts, total, pages: Math.ceil(total / pageSize) };
}

export async function createContact(data: ContactInput) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  const contact = await prisma.contact.create({
    data: {
      ...parsed.data,
      ownerId: parsed.data.ownerId ?? session.user.id,
    },
  });

  if (contact.companyId) {
    revalidatePath(`/companies/${contact.companyId}`);
  }
  revalidatePath("/contacts");
  return contact;
}

export async function updateContact(id: string, data: Partial<ContactInput>) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const contact = await prisma.contact.update({ where: { id }, data });
  revalidatePath("/contacts");
  if (contact.companyId) revalidatePath(`/companies/${contact.companyId}`);
  return contact;
}

export async function deleteContact(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  await prisma.contact.delete({ where: { id } });
  revalidatePath("/contacts");
}
