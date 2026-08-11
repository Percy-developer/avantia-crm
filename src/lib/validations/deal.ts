import { z } from "zod";
import { DealStatus } from "@prisma/client";

export const dealSchema = z.object({
  title: z.string().min(2, "Título requerido"),
  estimatedValue: z.coerce.number().positive().optional(),
  expectedCommission: z.coerce.number().positive().optional(),
  probability: z.coerce.number().int().min(0).max(100).optional(),
  expectedCloseDate: z.string().optional(),
  status: z.nativeEnum(DealStatus).default("OPEN"),
  notes: z.string().optional(),
  companyId: z.string().optional(),
  ownerId: z.string().optional(),
});

export type DealInput = z.infer<typeof dealSchema>;
