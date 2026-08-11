import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import type { InputJsonValue } from "@prisma/client/runtime/library";

const formSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  companyName: z.string().min(1),
  avgContractValue: z.coerce.number().optional(),
  diagnosisResult: z.string().optional(),
  rawData: z.record(z.unknown()).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = formSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Datos inválidos", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { name, email, companyName, avgContractValue, diagnosisResult, rawData } =
      parsed.data;

    // Find existing company by name (case-insensitive)
    let company = await prisma.company.findFirst({
      where: { name: { equals: companyName, mode: "insensitive" } },
    });

    // Create company if it doesn't exist
    if (!company) {
      company = await prisma.company.create({
        data: {
          name: companyName,
          avgContractValue: avgContractValue,
          status: "FORM_COMPLETED",
        },
      });
    } else {
      // Update stage if below FORM_COMPLETED
      const stageOrder = [
        "LEAD_IDENTIFIED",
        "RESEARCHED",
        "INVITATION_SENT",
        "CONNECTED",
        "FIRST_MESSAGE",
        "RESPONDED",
        "FORM_SENT",
        "FORM_COMPLETED",
      ];
      const currentIdx = stageOrder.indexOf(company.status);
      const targetIdx = stageOrder.indexOf("FORM_COMPLETED");

      if (currentIdx < targetIdx) {
        await prisma.company.update({
          where: { id: company.id },
          data: { status: "FORM_COMPLETED", stageEnteredAt: new Date() },
        });
      }
    }

    // Create form response
    const formResponse = await prisma.formResponse.create({
      data: {
        name,
        email,
        companyName,
        avgContractValue,
        diagnosisResult,
        rawData: (rawData ?? {}) as InputJsonValue,
        companyId: company.id,
        processed: false,
      },
    });

    // Auto-create contact if doesn't exist
    const existingContact = await prisma.contact.findFirst({
      where: {
        email,
        companyId: company.id,
      },
    });

    if (!existingContact) {
      const nameParts = name.trim().split(" ");
      await prisma.contact.create({
        data: {
          firstName: nameParts[0] ?? name,
          lastName: nameParts.slice(1).join(" ") || "-",
          email,
          companyId: company.id,
        },
      });
    }

    // Log activity
    await prisma.activity.create({
      data: {
        type: "FORM_RECEIVED",
        title: "Formulario de diagnóstico recibido",
        description: `${name} (${email}) completó el formulario de diagnóstico`,
        companyId: company.id,
      },
    });

    return NextResponse.json(
      { success: true, formResponseId: formResponse.id, companyId: company.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Form webhook error:", error);
    return NextResponse.json({ error: "Error interno" }, { status: 500 });
  }
}
