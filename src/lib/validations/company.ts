import { z } from "zod";
import { CompanyStatus, CompanyType, IcpStatus } from "@prisma/client";

export const companySchema = z.object({
  name: z.string().min(2, "Nombre requerido"),
  website: z.string().url("URL inválida").optional().or(z.literal("")),
  linkedinUrl: z.string().url("URL inválida").optional().or(z.literal("")),
  country: z.string().optional(),
  city: z.string().optional(),
  employeeCount: z.coerce.number().int().positive().optional(),
  estimatedRevenue: z.coerce.number().positive().optional(),
  avgContractValue: z.coerce.number().positive().optional(),
  avgTicket: z.coerce.number().positive().optional(),
  companyType: z.nativeEnum(CompanyType).optional(),
  services: z.array(z.string()).default([]),
  description: z.string().optional(),
  icp: z.nativeEnum(IcpStatus).default("POTENTIAL"),
  strategicScore: z.coerce.number().int().min(0).max(100).optional(),
  potential: z.string().optional(),
  status: z.nativeEnum(CompanyStatus).default("LEAD_IDENTIFIED"),
  observations: z.string().optional(),
  industryId: z.string().optional(),
  subIndustryId: z.string().optional(),
  ownerId: z.string().optional(),
});

export type CompanyInput = z.infer<typeof companySchema>;
