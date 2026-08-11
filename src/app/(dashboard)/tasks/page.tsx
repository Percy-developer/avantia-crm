import { getTasks } from "@/server/actions/tasks";
import { TasksClient } from "@/components/tasks/tasks-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Tareas" };

export default async function TasksPage() {
  const tasks = await getTasks();
  return <TasksClient initialTasks={tasks} />;
}
