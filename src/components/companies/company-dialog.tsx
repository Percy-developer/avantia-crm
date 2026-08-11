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
import { companySchema, type CompanyInput } from "@/lib/validations/company";
import { createCompany, updateCompany } from "@/server/actions/companies";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import type { Company } from "@prisma/client";

interface CompanyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  company?: Company;
}

const COMPANY_TYPES = [
  { value: "STARTUP", label: "Startup" },
  { value: "SMB", label: "PYME" },
  { value: "MID_MARKET", label: "Mid Market" },
  { value: "ENTERPRISE", label: "Enterprise" },
  { value: "AGENCY", label: "Agencia" },
  { value: "DISTRIBUTOR", label: "Distribuidor" },
  { value: "MANUFACTURER", label: "Fabricante" },
  { value: "OTHER", label: "Otro" },
];

const ICP_OPTIONS = [
  { value: "YES", label: "Sí es ICP" },
  { value: "NO", label: "No es ICP" },
  { value: "POTENTIAL", label: "Potencial ICP" },
];

export function CompanyDialog({ open, onOpenChange, company }: CompanyDialogProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const isEditing = !!company;

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CompanyInput>({
    resolver: zodResolver(companySchema),
    defaultValues: company
      ? {
          name: company.name,
          website: company.website ?? "",
          linkedinUrl: company.linkedinUrl ?? "",
          country: company.country ?? "",
          city: company.city ?? "",
          description: company.description ?? "",
          observations: company.observations ?? "",
          icp: company.icp,
          companyType: company.companyType ?? undefined,
        }
      : { icp: "POTENTIAL" },
  });

  useEffect(() => {
    if (!open) reset();
  }, [open, reset]);

  const onSubmit = async (data: CompanyInput) => {
    setIsLoading(true);
    try {
      if (isEditing) {
        await updateCompany(company.id, data);
        toast.success("Empresa actualizada");
      } else {
        await createCompany(data);
        toast.success("Empresa creada exitosamente");
      }
      onOpenChange(false);
      router.refresh();
    } catch (error) {
      toast.error("Ocurrió un error. Intenta de nuevo.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEditing ? "Editar empresa" : "Nueva empresa"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="name">Nombre *</Label>
              <Input
                id="name"
                placeholder="Nombre de la empresa"
                {...register("name")}
                className={errors.name ? "border-destructive" : ""}
              />
              {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="website">Sitio Web</Label>
              <Input
                id="website"
                placeholder="https://empresa.com"
                {...register("website")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="linkedinUrl">LinkedIn</Label>
              <Input
                id="linkedinUrl"
                placeholder="https://linkedin.com/company/..."
                {...register("linkedinUrl")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="country">País</Label>
              <Input id="country" placeholder="México" {...register("country")} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="city">Ciudad</Label>
              <Input id="city" placeholder="Ciudad de México" {...register("city")} />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="employeeCount">Empleados</Label>
              <Input
                id="employeeCount"
                type="number"
                placeholder="100"
                {...register("employeeCount")}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="avgContractValue">Valor promedio contrato (USD)</Label>
              <Input
                id="avgContractValue"
                type="number"
                placeholder="50000"
                {...register("avgContractValue")}
              />
            </div>

            <div className="space-y-1.5">
              <Label>Tipo de empresa</Label>
              <Select onValueChange={(v) => setValue("companyType", v as never)}>
                <SelectTrigger>
                  <SelectValue placeholder="Seleccionar tipo" />
                </SelectTrigger>
                <SelectContent>
                  {COMPANY_TYPES.map((t) => (
                    <SelectItem key={t.value} value={t.value}>
                      {t.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>ICP</Label>
              <Select
                defaultValue="POTENTIAL"
                onValueChange={(v) => setValue("icp", v as never)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ICP_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>
                      {o.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="description">Descripción</Label>
              <Textarea
                id="description"
                placeholder="Describe brevemente la empresa..."
                rows={3}
                {...register("description")}
              />
            </div>

            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="observations">Observaciones</Label>
              <Textarea
                id="observations"
                placeholder="Notas internas..."
                rows={2}
                {...register("observations")}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="bg-olive-500 hover:bg-olive-600 text-white"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Guardando...
                </>
              ) : isEditing ? (
                "Guardar cambios"
              ) : (
                "Crear empresa"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
