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
import { dealSchema, type DealInput } from "@/lib/validations/deal";
import { createDeal } from "@/server/actions/deals";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface DealDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  companyId?: string;
}

export function DealDialog({ open, onOpenChange, companyId }: DealDialogProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<DealInput>({
    resolver: zodResolver(dealSchema),
    defaultValues: { status: "OPEN", probability: 50, companyId },
  });

  useEffect(() => {
    if (!open) reset({ status: "OPEN", probability: 50, companyId });
  }, [open, reset, companyId]);

  const onSubmit = async (data: DealInput) => {
    setLoading(true);
    try {
      await createDeal(data);
      toast.success("Deal creado exitosamente");
      onOpenChange(false);
      router.refresh();
    } catch (e) {
      toast.error("Error al crear el deal");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nuevo deal</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Título *</Label>
            <Input
              placeholder="Ej: Representación comercial Q1 2025"
              {...register("title")}
              className={errors.title ? "border-destructive" : ""}
            />
            {errors.title && (
              <p className="text-xs text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Valor estimado (USD)</Label>
              <Input
                type="number"
                placeholder="50000"
                {...register("estimatedValue")}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Comisión esperada (USD)</Label>
              <Input
                type="number"
                placeholder="5000"
                {...register("expectedCommission")}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label>Probabilidad (%)</Label>
              <Input
                type="number"
                min={0}
                max={100}
                placeholder="50"
                {...register("probability")}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Fecha cierre esperado</Label>
              <Input type="date" {...register("expectedCloseDate")} />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label>Estado</Label>
            <Select
              defaultValue="OPEN"
              onValueChange={(v) => setValue("status", v as DealInput["status"])}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OPEN">Abierto</SelectItem>
                <SelectItem value="WON">Ganado</SelectItem>
                <SelectItem value="LOST">Perdido</SelectItem>
                <SelectItem value="ON_HOLD">En espera</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>Notas</Label>
            <Textarea
              placeholder="Contexto adicional del deal..."
              rows={2}
              {...register("notes")}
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
                "Crear deal"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
