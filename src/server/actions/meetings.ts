"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const meetingSchema = z.object({
  title: z.string().min(2, "Título requerido"),
  description: z.string().optional(),
  scheduledAt: z.string(),
  duration: z.coerce.number().int().positive().optional(),
  meetingUrl: z.string().url().optional().or(z.literal("")),
  companyId: z.string().optional(),
  contactIds: z.array(z.string()).optional(),
});

type MeetingInput = z.infer<typeof meetingSchema>;

export async function getMeetings(params?: { companyId?: string }) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  return prisma.meeting.findMany({
    where: { ...(params?.companyId && { companyId: params.companyId }) },
    include: {
      company: { select: { id: true, name: true } },
      creator: { select: { id: true, name: true } },
      contacts: { select: { id: true, firstName: true, lastName: true } },
    },
    orderBy: { scheduledAt: "desc" },
  });
}

export async function createMeeting(data: MeetingInput) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const parsed = meetingSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  const meeting = await prisma.meeting.create({
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      scheduledAt: new Date(parsed.data.scheduledAt),
      duration: parsed.data.duration,
      meetingUrl: parsed.data.meetingUrl || undefined,
      companyId: parsed.data.companyId,
      creatorId: session.user.id,
      contacts: parsed.data.contactIds
        ? { connect: parsed.data.contactIds.map((id) => ({ id })) }
        : undefined,
    },
  });

  if (meeting.companyId) {
    await prisma.company.update({
      where: { id: meeting.companyId },
      data: { meetingCount: { increment: 1 } },
    });

    await prisma.activity.create({
      data: {
        type: "MEETING",
        title: `Reunión agendada: ${meeting.title}`,
        description: `Programada para ${new Date(parsed.data.scheduledAt).toLocaleDateString("es-MX")}`,
        companyId: meeting.companyId,
        userId: session.user.id,
      },
    });
  }

  revalidatePath("/activities");
  if (meeting.companyId) revalidatePath(`/companies/${meeting.companyId}`);
  return meeting;
}

export async function updateMeetingStatus(
  id: string,
  status: "COMPLETED" | "CANCELLED" | "NO_SHOW",
  outcome?: string
) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const meeting = await prisma.meeting.update({
    where: { id },
    data: { status, outcome },
  });

  revalidatePath("/activities");
  return meeting;
}
