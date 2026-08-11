"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const noteSchema = z.object({
  content: z.string().min(1, "Contenido requerido"),
  companyId: z.string().optional(),
  isPinned: z.boolean().optional(),
});

export async function createNote(data: z.infer<typeof noteSchema>) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const parsed = noteSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  const note = await prisma.note.create({
    data: {
      ...parsed.data,
      authorId: session.user.id,
    },
    include: {
      author: { select: { id: true, name: true, image: true } },
    },
  });

  if (note.companyId) revalidatePath(`/companies/${note.companyId}`);
  return note;
}

export async function updateNote(id: string, content: string) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const note = await prisma.note.update({
    where: { id },
    data: { content },
  });

  if (note.companyId) revalidatePath(`/companies/${note.companyId}`);
  return note;
}

export async function deleteNote(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const note = await prisma.note.findUnique({ where: { id } });
  await prisma.note.delete({ where: { id } });
  if (note?.companyId) revalidatePath(`/companies/${note.companyId}`);
}

export async function togglePinNote(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const note = await prisma.note.findUnique({ where: { id } });
  if (!note) throw new Error("Nota no encontrada");

  const updated = await prisma.note.update({
    where: { id },
    data: { isPinned: !note.isPinned },
  });

  if (updated.companyId) revalidatePath(`/companies/${updated.companyId}`);
  return updated;
}
