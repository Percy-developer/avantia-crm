"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import type { ImportedCompanyRow } from "@/lib/import-export";

export async function importCompanies(rows: ImportedCompanyRow[]) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const validRows = rows.filter((r) => r.errors.length === 0 && r.name);
  let created = 0;
  let skipped = 0;

  for (const row of validRows) {
    // Find or get industry
    let industryId: string | undefined;
    if (row.industryName) {
      const industry = await prisma.industry.findFirst({
        where: { name: { equals: row.industryName, mode: "insensitive" } },
      });
      if (industry) industryId = industry.id;
    }

    // Check if company already exists
    const existing = await prisma.company.findFirst({
      where: { name: { equals: row.name, mode: "insensitive" } },
    });

    if (existing) {
      skipped++;
      continue;
    }

    await prisma.company.create({
      data: {
        name: row.name,
        website: row.website,
        linkedinUrl: row.linkedinUrl,
        country: row.country,
        city: row.city,
        employeeCount: row.employeeCount,
        estimatedRevenue: row.estimatedRevenue,
        avgContractValue: row.avgContractValue,
        description: row.description,
        industryId,
        ownerId: session.user.id,
        status: "LEAD_IDENTIFIED",
      },
    });
    created++;
  }

  revalidatePath("/companies");
  revalidatePath("/pipeline");

  return { created, skipped, total: validRows.length };
}
