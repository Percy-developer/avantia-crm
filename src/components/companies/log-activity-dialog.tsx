"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createActivity } from "@/server/actions/activities";
import { toast } from "sonner";
import { ActivityType } from "@prisma/client";

interface LogActivityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  companyId: string;
  companyName: string;
}

const ACTIVITY_TYPES = [
  { value: ActivityType.NOTE, label: "📝 Nota" },
  { value: ActivityType.CALL, label: "📞 Llamada" },
  { value: ActivityType.EMAIL, label: "📧 Email" },
  { value: ActivityType.LINKEDIN_MESSAGE, label: "💼 Mensaje LinkedIn" },
  { value: ActivityType.MEETING, label: "📅 Reunión" },
  { value: ActivityType.DOCUMENT_SENT, label: "📄 Documento enviado" },
];

interface FormValues {
  type: ActivityType;
  description: string;
}

export function LogActivityDialog({
  open,
  onOpenChange,
  companyId,
  companyName,
}: LogActivityDialogProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [activityType, setActivityType] = useState<ActivityType>(ActivityType.NOTE);
  const { register, handleSubmit, reset } = useForm<FormValues>();

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
      await createActivity({
        type: activityType,
        title: ACTIVITY_TYPES.find((t) => t.value === activityType)?.label.replace(/^.{2} /, "") ?? activityType,
        description: data.description,
        companyId,
      });
      toast.success("Actividad registrada");
      reset();
      onOpenChange(false);
      router.refresh();
    } catch (e) {
      toast.error("Error al registrar la actividad");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Registrar actividad</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Tipo de actividad</Label>
            <Select
              value={activityType}
              onValueChange={(v) => setActivityType(v as ActivityType)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {ACTIVITY_TYPES.map((t) => (
                  <SelectItem key={t.value} value={t.value}>
                    {t.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Descripción</Label>
            <Textarea
              placeholder={`Detalles sobre la ${activityType.toLowerCase().replace("_", " ")} con ${companyName}...`}
              rows={3}
              {...register("description")}
            />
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
                "Registrar"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
