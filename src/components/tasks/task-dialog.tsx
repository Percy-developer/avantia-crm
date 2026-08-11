"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { taskSchema, type TaskInput } from "@/lib/validations/task";
import { createTask } from "@/server/actions/tasks";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface TaskDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  companyId?: string;
}

const PRIORITIES = [
  { value: "LOW", label: "🟢 Baja" },
  { value: "MEDIUM", label: "🟡 Media" },
  { value: "HIGH", label: "🟠 Alta" },
  { value: "URGENT", label: "🔴 Urgente" },
];

export function TaskDialog({ open, onOpenChange, companyId }: TaskDialogProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<TaskInput>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      priority: "MEDIUM",
      status: "PENDING",
      companyId,
    },
  });

  useEffect(() => {
    if (!open) reset({ priority: "MEDIUM", status: "PENDING", companyId });
  }, [open, reset, companyId]);

  const onSubmit = async (data: TaskInput) => {
    setLoading(true);
    try {
      await createTask(data);
      toast.success("Tarea creada");
      onOpenChange(false);
      router.refresh();
    } catch (e) {
      toast.error("Error al crear la tarea");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nueva tarea</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Título *</Label>
            <Input
              placeholder="Ej: Enviar propuesta comercial"
              {...register("title")}
              className={errors.title ? "border-destructive" : ""}
            />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label>Descripción</Label>
            <Textarea
              placeholder="Detalles adicionales..."
              rows={2}
              {...register("description")}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Fecha límite</Label>
              <Input type="date" {...register("dueDate")} />
            </div>
            <div className="space-y-1.5">
              <Label>Prioridad</Label>
              <Select
                defaultValue="MEDIUM"
                onValueChange={(v) => setValue("priority", v as TaskInput["priority"])}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {PRIORITIES.map((p) => (
                    <SelectItem key={p.value} value={p.value}>
                      {p.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-olive-500 hover:bg-olive-600 text-white"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Crear tarea"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
