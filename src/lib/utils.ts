import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { CompanyStatus, TaskPriority, DealStatus } from "@prisma/client";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(value: number | null | undefined): string {
  if (value == null) return "—";
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatNumber(value: number | null | undefined): string {
  if (value == null) return "—";
  return new Intl.NumberFormat("es-MX").format(value);
}

export function formatDate(date: Date | string | null | undefined): string {
  if (!date) return "—";
  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
}

export function formatRelativeDate(date: Date | string | null | undefined): string {
  if (!date) return "—";
  const d = new Date(date);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Hoy";
  if (diffDays === 1) return "Ayer";
  if (diffDays < 7) return `Hace ${diffDays} días`;
  if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
  return formatDate(date);
}

export const STAGE_LABELS: Record<CompanyStatus, string> = {
  LEAD_IDENTIFIED: "Lead Identificado",
  RESEARCHED: "Investigado",
  INVITATION_SENT: "Invitación Enviada",
  CONNECTED: "Conectado",
  FIRST_MESSAGE: "Primer Mensaje",
  RESPONDED: "Respondió",
  FORM_SENT: "Formulario Enviado",
  FORM_COMPLETED: "Formulario Completado",
  DIAGNOSIS_DONE: "Diagnóstico Realizado",
  MEETING_SCHEDULED: "Reunión Agendada",
  NEGOTIATION: "Negociación",
  REPRESENTED_CLIENT: "Cliente Representado",
};

export const STAGE_COLORS: Record<CompanyStatus, string> = {
  LEAD_IDENTIFIED: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  RESEARCHED: "bg-zinc-500/10 text-zinc-600 dark:text-zinc-400",
  INVITATION_SENT: "bg-olive-500/10 text-olive-600 dark:text-olive-400",
  CONNECTED: "bg-olive-500/15 text-olive-600 dark:text-olive-400",
  FIRST_MESSAGE: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  RESPONDED: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400",
  FORM_SENT: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  FORM_COMPLETED: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
  DIAGNOSIS_DONE: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  MEETING_SCHEDULED: "bg-orange-500/10 text-orange-600 dark:text-orange-400",
  NEGOTIATION: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400",
  REPRESENTED_CLIENT: "bg-green-500/10 text-green-600 dark:text-green-400",
};

export const PRIORITY_LABELS: Record<TaskPriority, string> = {
  LOW: "Baja",
  MEDIUM: "Media",
  HIGH: "Alta",
  URGENT: "Urgente",
};

export const PRIORITY_COLORS: Record<TaskPriority, string> = {
  LOW: "bg-slate-500/10 text-slate-600",
  MEDIUM: "bg-blue-500/10 text-blue-600",
  HIGH: "bg-orange-500/10 text-orange-600",
  URGENT: "bg-red-500/10 text-red-600",
};

export const DEAL_STATUS_LABELS: Record<DealStatus, string> = {
  OPEN: "Abierto",
  WON: "Ganado",
  LOST: "Perdido",
  ON_HOLD: "En espera",
};

export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
}
