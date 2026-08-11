"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { CompanyStatus } from "@prisma/client";

export async function getDashboardStats() {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const [
    totalCompanies,
    totalContacts,
    totalLeads,
    representedClients,
    openDeals,
    pipelineByStage,
    recentActivities,
    tasksDue,
    conversionData,
  ] = await Promise.all([
    prisma.company.count(),
    prisma.contact.count(),
    prisma.company.count({ where: { status: { not: CompanyStatus.REPRESENTED_CLIENT } } }),
    prisma.company.count({ where: { status: CompanyStatus.REPRESENTED_CLIENT } }),
    prisma.deal.aggregate({
      where: { status: "OPEN" },
      _sum: { estimatedValue: true, expectedCommission: true },
    }),
    prisma.company.groupBy({
      by: ["status"],
      _count: { status: true },
    }),
    prisma.activity.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      include: {
        company: { select: { id: true, name: true } },
        user: { select: { id: true, name: true, image: true } },
      },
    }),
    prisma.task.findMany({
      where: {
        status: { in: ["PENDING", "IN_PROGRESS"] },
        dueDate: { lte: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
      },
      include: {
        company: { select: { id: true, name: true } },
        assignee: { select: { id: true, name: true } },
      },
      orderBy: { dueDate: "asc" },
      take: 5,
    }),
    // Conversion rates between stages
    prisma.company.groupBy({
      by: ["status"],
      _count: { id: true },
    }),
  ]);

  const stageOrder: CompanyStatus[] = [
    CompanyStatus.LEAD_IDENTIFIED,
    CompanyStatus.RESEARCHED,
    CompanyStatus.INVITATION_SENT,
    CompanyStatus.CONNECTED,
    CompanyStatus.FIRST_MESSAGE,
    CompanyStatus.RESPONDED,
    CompanyStatus.FORM_SENT,
    CompanyStatus.FORM_COMPLETED,
    CompanyStatus.DIAGNOSIS_DONE,
    CompanyStatus.MEETING_SCHEDULED,
    CompanyStatus.NEGOTIATION,
    CompanyStatus.REPRESENTED_CLIENT,
  ];

  const stageLabels: Record<CompanyStatus, string> = {
    LEAD_IDENTIFIED: "Lead",
    RESEARCHED: "Investigado",
    INVITATION_SENT: "Invitación",
    CONNECTED: "Conectado",
    FIRST_MESSAGE: "1er Mensaje",
    RESPONDED: "Respondió",
    FORM_SENT: "Form. Enviado",
    FORM_COMPLETED: "Form. Completo",
    DIAGNOSIS_DONE: "Diagnóstico",
    MEETING_SCHEDULED: "Reunión",
    NEGOTIATION: "Negociación",
    REPRESENTED_CLIENT: "Cliente",
  };

  const pipelineChartData = stageOrder.map((status) => {
    const found = pipelineByStage.find((s) => s.status === status);
    return {
      stage: stageLabels[status],
      count: found?._count?.status ?? 0,
      status,
    };
  });

  return {
    totalCompanies,
    totalContacts,
    totalLeads,
    representedClients,
    pipelineValue: openDeals._sum.estimatedValue ?? 0,
    expectedCommissions: openDeals._sum.expectedCommission ?? 0,
    pipelineChartData,
    recentActivities,
    tasksDue,
    conversionRate:
      totalCompanies > 0
        ? Math.round((representedClients / totalCompanies) * 100)
        : 0,
  };
}
