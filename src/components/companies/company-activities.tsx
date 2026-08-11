"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  Phone,
  Mail,
  Linkedin,
  Calendar,
  FileText,
  GitBranch,
  CheckSquare,
  ClipboardList,
  Activity,
} from "lucide-react";
import { formatRelativeDate } from "@/lib/utils";
import type { Activity as ActivityModel, User } from "@prisma/client";
import { ActivityType } from "@prisma/client";

type ActivityWithUser = ActivityModel & {
  user: Pick<User, "id" | "name" | "image"> | null;
};

interface CompanyActivitiesProps {
  activities: ActivityWithUser[];
  companyId: string;
}

const ACTIVITY_ICONS: Record<ActivityType, React.ElementType> = {
  NOTE: MessageSquare,
  CALL: Phone,
  EMAIL: Mail,
  LINKEDIN_MESSAGE: Linkedin,
  MEETING: Calendar,
  DOCUMENT_SENT: FileText,
  STATUS_CHANGE: GitBranch,
  TASK_COMPLETED: CheckSquare,
  FORM_RECEIVED: ClipboardList,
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

export function CompanyActivities({ activities }: CompanyActivitiesProps) {
  if (activities.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <Activity className="h-8 w-8 mx-auto mb-3 opacity-30" />
        <p className="text-sm">Sin actividades registradas</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {activities.map((activity, i) => {
        const Icon = ACTIVITY_ICONS[activity.type] ?? Activity;
        const colorClass = ACTIVITY_COLORS[activity.type] ?? "bg-muted text-muted-foreground";

        return (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            className="flex items-start gap-3 py-3 border-b border-border/50 last:border-0"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}>
              <Icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{activity.title}</p>
              {activity.description && (
                <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                  {activity.description}
                </p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                {activity.user?.name ?? "Sistema"} · {formatRelativeDate(activity.createdAt)}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
