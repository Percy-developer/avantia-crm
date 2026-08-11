"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { taskSchema } from "@/lib/validations/task";
import { revalidatePath } from "next/cache";
import type { TaskInput } from "@/lib/validations/task";

export async function getTasks(params?: {
  companyId?: string;
  assigneeId?: string;
  status?: string;
}) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const { companyId, assigneeId, status } = params ?? {};

  return prisma.task.findMany({
    where: {
      ...(companyId && { companyId }),
      ...(assigneeId && { assigneeId }),
      ...(status && { status: status as never }),
    },
    include: {
      company: { select: { id: true, name: true } },
      assignee: { select: { id: true, name: true, image: true } },
    },
    orderBy: [{ dueDate: "asc" }, { createdAt: "desc" }],
  });
}

export async function createTask(data: TaskInput) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const parsed = taskSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  const task = await prisma.task.create({
    data: {
      ...parsed.data,
      dueDate: parsed.data.dueDate ? new Date(parsed.data.dueDate) : undefined,
      reminderAt: parsed.data.reminderAt ? new Date(parsed.data.reminderAt) : undefined,
      assigneeId: parsed.data.assigneeId ?? session.user.id,
    },
  });

  revalidatePath("/tasks");
  if (task.companyId) revalidatePath(`/companies/${task.companyId}`);
  return task;
}

export async function updateTask(id: string, data: Partial<TaskInput>) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const task = await prisma.task.update({
    where: { id },
    data: {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
    },
  });

  revalidatePath("/tasks");
  return task;
}

export async function deleteTask(id: string) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  await prisma.task.delete({ where: { id } });
  revalidatePath("/tasks");
}
