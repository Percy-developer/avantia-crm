"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { ActivityType } from "@prisma/client";

const activitySchema = z.object({
  type: z.nativeEnum(ActivityType),
  title: z.string().min(1),
  description: z.string().optional(),
  companyId: z.string().optional(),
  contactId: z.string().optional(),
  metadata: z.record(z.unknown()).optional(),
});

type ActivityInput = z.infer<typeof activitySchema>;

export async function createActivity(data: ActivityInput) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");

  const parsed = activitySchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  const activity = await prisma.activity.create({
    data: {
      type: parsed.data.type,
      title: parsed.data.title,
      description: parsed.data.description,
      companyId: parsed.data.companyId,
      contactId: parsed.data.contactId,
      metadata: parsed.data.metadata as any,
      userId: session.user.id,
    },
  });

  // Update company counters
  if (activity.companyId) {
    const updates: Record<string, { increment: number }> = {};
    if (activity.type === "CALL") updates.callCount = { increment: 1 };
    if (activity.type === "LINKEDIN_MESSAGE") updates.linkedinMessageCount = { increment: 1 };
    if (activity.type === "EMAIL" || activity.type === "LINKEDIN_MESSAGE") {
      updates.messageCount = { increment: 1 };
    }
    if (Object.keys(updates).length > 0) {
      await prisma.company.update({
        where: { id: activity.companyId },
        data: { ...updates, lastContactDate: new Date() },
      });
    }

    revalidatePath(`/companies/${activity.companyId}`);
  }

  revalidatePath("/activities");
  return activity;
}
