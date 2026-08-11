"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { updateCompanyStage } from "@/server/actions/companies";
import { STAGE_LABELS, STAGE_COLORS, cn } from "@/lib/utils";
import { toast } from "sonner";
import { CompanyStatus } from "@prisma/client";

const STAGES = Object.values(CompanyStatus);

interface StageSelectProps {
  companyId: string;
  currentStatus: CompanyStatus;
}

export function StageSelect({ companyId, currentStatus }: StageSelectProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [current, setCurrent] = useState<CompanyStatus>(currentStatus);

  const handleChange = async (status: CompanyStatus) => {
    if (status === current) return;
    setLoading(true);
    const previous = current;
    setCurrent(status); // optimistic
    try {
      await updateCompanyStage(companyId, status);
      toast.success(`Etapa actualizada: ${STAGE_LABELS[status]}`);
      router.refresh();
    } catch {
      setCurrent(previous);
      toast.error("Error al cambiar la etapa");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          disabled={loading}
          className="gap-2"
        >
          {loading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <span
              className={cn(
                "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium border-0",
                STAGE_COLORS[current]
              )}
            >
              {STAGE_LABELS[current]}
            </span>
          )}
          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 max-h-80 overflow-y-auto">
        {STAGES.map((stage) => (
          <DropdownMenuItem
            key={stage}
            onClick={() => handleChange(stage)}
            className="flex items-center justify-between"
          >
            <span
              className={cn(
                "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium border-0",
                STAGE_COLORS[stage]
              )}
            >
              {STAGE_LABELS[stage]}
            </span>
            {stage === current && <Check className="h-4 w-4 text-olive-500" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
