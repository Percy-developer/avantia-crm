"use client";

import { motion } from "framer-motion";
import {
  MessageSquare, Phone, Mail, Linkedin, Calendar,
  FileText, GitBranch, CheckSquare, ClipboardList, Activity,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatRelativeDate } from "@/lib/utils";
import Link from "next/link";
import { ActivityType } from "@prisma/client";
import type { Activity as ActivityModel, Company, Contact, User } from "@prisma/client";

type ActivityFull = ActivityModel & {
  company: Pick<Company, "id" | "name"> | null;
  contact: Pick<Contact, "id" | "firstName" | "lastName"> | null;
  user: Pick<User, "id" | "name" | "image"> | null;
};

interface ActivitiesClientProps {
  activities: ActivityFull[];
}

const TYPE_LABELS: Record<ActivityType, string> = {
  NOTE: "Nota",
  CALL: "Llamada",
  EMAIL: "Email",
  LINKEDIN_MESSAGE: "LinkedIn",
  MEETING: "Reunión",
  DOCUMENT_SENT: "Documento",
  STATUS_CHANGE: "Cambio de etapa",
  TASK_COMPLETED: "Tarea completada",
  FORM_RECEIVED: "Formulario recibido",
};

const ACTIVITY_ICONS: Record<ActivityType, React.ElementType> = {
  NOTE: MessageSquare, CALL: Phone, EMAIL: Mail, LINKEDIN_MESSAGE: Linkedin,
  MEETING: Calendar, DOCUMENT_SENT: FileText, STATUS_CHANGE: GitBranch,
  TASK_COMPLETED: CheckSquare, FORM_RECEIVED: ClipboardList,
};

const ACTIVITY_COLORS: Record<ActivityType, string> = {
  NOTE: "bg-blue-500/10 text-blue-500",
  CALL: "bg-green-500/10 text-green-500",
  EMAIL: "bg-violet-500/10 text-violet-500",
  LINKEDIN_MESSAGE: "bg-sky-500/10 text-sky-500",
  MEETING: "bg-orange-500/10 text-orange-500",
  DOCUMENT_SENT: "bg-amber-500/10 text-amber-500",
  STATUS_CHANGE: "bg-olive-500/10 text-olive-500",
  TASK_COMPLETED: "bg-emerald-500/10 text-emerald-500",
  FORM_RECEIVED: "bg-purple-500/10 text-purple-500",
};

export function ActivitiesClient({ activities }: ActivitiesClientProps) {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight">Actividades</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Historial completo de interacciones
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
        <Card>
          <CardContent className="p-0">
            {activities.length === 0 ? (
              <div className="py-12 text-center text-muted-foreground text-sm">
                <Activity className="h-8 w-8 mx-auto mb-3 opacity-30" />
                Sin actividades registradas
              </div>
            ) : (
              <div className="divide-y divide-border">
                {activities.map((activity, i) => {
                  const Icon = ACTIVITY_ICONS[activity.type] ?? Activity;
                  const colorClass = ACTIVITY_COLORS[activity.type] ?? "bg-muted text-muted-foreground";

                  return (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.02 }}
                      className="flex items-start gap-4 px-4 py-3.5"
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}>
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium">{activity.title}</p>
                            {activity.description && (
                              <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                                {activity.description}
                              </p>
                            )}
                          </div>
                          <Badge className="bg-muted text-muted-foreground border-0 text-xs shrink-0">
                            {TYPE_LABELS[activity.type]}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground flex-wrap">
                          {activity.company && (
                            <Link
                              href={`/companies/${activity.company.id}`}
                              className="hover:text-foreground transition-colors"
                            >
                              {activity.company.name}
                            </Link>
                          )}
                          {activity.user && (
                            <span>{activity.user.name}</span>
                          )}
                          <span>{formatRelativeDate(activity.createdAt)}</span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
