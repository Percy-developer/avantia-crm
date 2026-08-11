import { z } from "zod";
import { ContactStatus } from "@prisma/client";

export const contactSchema = z.object({
  firstName: z.string().min(1, "Nombre requerido"),
  lastName: z.string().min(1, "Apellido requerido"),
  position: z.string().optional(),
  email: z.string().email("Email inválido").optional().or(z.literal("")),
  phone: z.string().optional(),
  linkedinUrl: z.string().url("URL inválida").optional().or(z.literal("")),
  notes: z.string().optional(),
  status: z.nativeEnum(ContactStatus).default("ACTIVE"),
  companyId: z.string().optional(),
  ownerId: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
