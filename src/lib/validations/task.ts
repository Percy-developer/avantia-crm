import { z } from "zod";
import { TaskPriority, TaskStatus } from "@prisma/client";

export const taskSchema = z.object({
  title: z.string().min(2, "Título requerido"),
  description: z.string().optional(),
  dueDate: z.string().optional(),
  priority: z.nativeEnum(TaskPriority).default("MEDIUM"),
  status: z.nativeEnum(TaskStatus).default("PENDING"),
  reminderAt: z.string().optional(),
  companyId: z.string().optional(),
  assigneeId: z.string().optional(),
});

export type TaskInput = z.infer<typeof taskSchema>;
