"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, CheckSquare, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TaskDialog } from "@/components/tasks/task-dialog";
import { updateTask } from "@/server/actions/tasks";
import { toast } from "sonner";
import { formatDate, PRIORITY_COLORS, PRIORITY_LABELS } from "@/lib/utils";
import { TaskStatus } from "@prisma/client";
import type { Task, User } from "@prisma/client";

type TaskWithAssignee = Task & {
  assignee: Pick<User, "id" | "name"> | null;
};

interface CompanyTasksProps {
  tasks: TaskWithAssignee[];
  companyId: string;
}

export function CompanyTasks({ tasks, companyId }: CompanyTasksProps) {
  const router = useRouter();
  const [taskDialogOpen, setTaskDialogOpen] = useState(false);

  const toggleTask = async (task: TaskWithAssignee) => {
    try {
      await updateTask(task.id, {
        status:
          task.status === TaskStatus.COMPLETED
            ? TaskStatus.PENDING
            : TaskStatus.COMPLETED,
      });
      router.refresh();
    } catch {
      toast.error("Error al actualizar la tarea");
    }
  };

  const pending = tasks.filter((t) => t.status !== TaskStatus.COMPLETED);
  const completed = tasks.filter((t) => t.status === TaskStatus.COMPLETED);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {pending.length} tarea{pending.length !== 1 ? "s" : ""} pendiente
          {pending.length !== 1 ? "s" : ""}
        </p>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setTaskDialogOpen(true)}
        >
          <Plus className="h-4 w-4" />
          Nueva tarea
        </Button>
      </div>

      {tasks.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground py-8">
          Sin tareas para esta empresa
        </p>
      ) : (
        <div className="space-y-1">
          {[...pending, ...completed].map((task) => (
            <div
              key={task.id}
              className="flex items-start gap-3 py-2.5 px-3 rounded-lg hover:bg-muted/30 transition-colors"
            >
              <button
                onClick={() => toggleTask(task)}
                className="mt-0.5 text-muted-foreground hover:text-olive-500 transition-colors shrink-0"
              >
                {task.status === TaskStatus.COMPLETED ? (
                  <CheckSquare className="h-4 w-4 text-olive-500" />
                ) : (
                  <Circle className="h-4 w-4" />
                )}
              </button>
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium ${
                    task.status === TaskStatus.COMPLETED
                      ? "line-through text-muted-foreground"
                      : ""
                  }`}
                >
                  {task.title}
                </p>
                <div className="flex items-center gap-2 mt-1 flex-wrap">
                  <Badge
                    className={`${PRIORITY_COLORS[task.priority]} border-0 text-xs`}
                  >
                    {PRIORITY_LABELS[task.priority]}
                  </Badge>
                  {task.dueDate && (
                    <span className="text-xs text-muted-foreground">
                      Vence: {formatDate(task.dueDate)}
                    </span>
                  )}
                  {task.assignee && (
                    <span className="text-xs text-muted-foreground">
                      → {task.assignee.name}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <TaskDialog
        open={taskDialogOpen}
        onOpenChange={setTaskDialogOpen}
        companyId={companyId}
      />
    </div>
  );
}
