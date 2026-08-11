"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, CheckSquare, Circle, Calendar, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { updateTask } from "@/server/actions/tasks";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  formatDate,
  PRIORITY_LABELS,
  PRIORITY_COLORS,
} from "@/lib/utils";
import { TaskStatus } from "@prisma/client";
import type { Task, Company, User as UserModel } from "@prisma/client";

type TaskWithRelations = Task & {
  company: Pick<Company, "id" | "name"> | null;
  assignee: Pick<UserModel, "id" | "name" | "image"> | null;
};

interface TasksClientProps {
  initialTasks: TaskWithRelations[];
}

export function TasksClient({ initialTasks }: TasksClientProps) {
  const router = useRouter();
  const [tasks, setTasks] = useState(initialTasks);

  const pending = tasks.filter((t) => t.status === TaskStatus.PENDING);
  const inProgress = tasks.filter((t) => t.status === TaskStatus.IN_PROGRESS);
  const completed = tasks.filter((t) => t.status === TaskStatus.COMPLETED);

  const toggleTask = async (task: TaskWithRelations) => {
    const newStatus =
      task.status === TaskStatus.COMPLETED
        ? TaskStatus.PENDING
        : TaskStatus.COMPLETED;

    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: newStatus } : t))
    );

    try {
      await updateTask(task.id, { status: newStatus });
      router.refresh();
    } catch {
      toast.error("Error al actualizar la tarea");
      setTasks(initialTasks);
    }
  };

  const TaskItem = ({ task }: { task: TaskWithRelations }) => (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-3 py-3 px-4 rounded-xl hover:bg-muted/30 transition-colors"
    >
      <button
        onClick={() => toggleTask(task)}
        className="mt-0.5 text-muted-foreground hover:text-olive-500 transition-colors"
      >
        {task.status === TaskStatus.COMPLETED ? (
          <CheckSquare className="h-5 w-5 text-olive-500" />
        ) : (
          <Circle className="h-5 w-5" />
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
        {task.description && (
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
            {task.description}
          </p>
        )}

        <div className="flex items-center gap-3 mt-1.5 flex-wrap">
          <Badge
            className={`${PRIORITY_COLORS[task.priority]} border-0 text-xs`}
          >
            {PRIORITY_LABELS[task.priority]}
          </Badge>
          {task.dueDate && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              {formatDate(task.dueDate)}
            </span>
          )}
          {task.company && (
            <span className="text-xs text-muted-foreground">
              {task.company.name}
            </span>
          )}
          {task.assignee && (
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <User className="h-3 w-3" />
              {task.assignee.name}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Tareas</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {pending.length + inProgress.length} tarea{pending.length + inProgress.length !== 1 ? "s" : ""} pendiente{pending.length + inProgress.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button className="bg-olive-500 hover:bg-olive-600 text-white">
          <Plus className="h-4 w-4" />
          Nueva tarea
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        <Tabs defaultValue="pending">
          <TabsList>
            <TabsTrigger value="pending">
              Pendientes ({pending.length})
            </TabsTrigger>
            <TabsTrigger value="in_progress">
              En progreso ({inProgress.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completadas ({completed.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending">
            <Card className="mt-4">
              <CardContent className="p-0">
                {pending.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground text-sm">
                    <CheckSquare className="h-8 w-8 mx-auto mb-3 opacity-30" />
                    Sin tareas pendientes
                  </div>
                ) : (
                  pending.map((task) => <TaskItem key={task.id} task={task} />)
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="in_progress">
            <Card className="mt-4">
              <CardContent className="p-0">
                {inProgress.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground text-sm">
                    Sin tareas en progreso
                  </div>
                ) : (
                  inProgress.map((task) => <TaskItem key={task.id} task={task} />)
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="completed">
            <Card className="mt-4">
              <CardContent className="p-0">
                {completed.length === 0 ? (
                  <div className="py-12 text-center text-muted-foreground text-sm">
                    Sin tareas completadas
                  </div>
                ) : (
                  completed.map((task) => <TaskItem key={task.id} task={task} />)
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
}
