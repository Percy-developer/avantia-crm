"use server";

import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/auth";
import { revalidatePath } from "next/cache";
import { createHash } from "crypto";
import { sendWelcomeEmail } from "@/lib/email";
import type { RegisterInput } from "@/lib/validations/auth";

function hashPassword(password: string): string {
  return createHash("sha256").update(password).digest("hex");
}

function generatePassword(length = 12): string {
  const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$";
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export async function createUser(data: RegisterInput) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");
  if ((session.user as { role?: string }).role !== "ADMIN") throw new Error("Solo administradores");

  const parsed = registerSchema.safeParse(data);
  if (!parsed.success) throw new Error(parsed.error.message);

  const existing = await prisma.user.findUnique({
    where: { email: parsed.data.email },
  });
  if (existing) throw new Error("Ya existe un usuario con ese email");

  const tempPassword = generatePassword();

  const user = await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      password: hashPassword(tempPassword),
      role: parsed.data.role as "ADMIN" | "COMMERCIAL",
    },
  });

  // Send welcome email (non-blocking)
  sendWelcomeEmail({
    to: user.email!,
    name: user.name!,
    temporaryPassword: tempPassword,
  }).catch(console.error);

  revalidatePath("/settings");
  return user;
}

export async function toggleUserStatus(userId: string) {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");
  if ((session.user as { role?: string }).role !== "ADMIN") throw new Error("Solo administradores");

  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("Usuario no encontrado");

  await prisma.user.update({
    where: { id: userId },
    data: { isActive: !user.isActive },
  });

  revalidatePath("/settings");
}

export async function updateUserRole(userId: string, role: "ADMIN" | "COMMERCIAL") {
  const session = await auth();
  if (!session?.user) throw new Error("No autorizado");
  if ((session.user as { role?: string }).role !== "ADMIN") throw new Error("Solo administradores");

  await prisma.user.update({
    where: { id: userId },
    data: { role },
  });

  revalidatePath("/settings");
}
