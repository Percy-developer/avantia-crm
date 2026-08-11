"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { PipelineCard } from "@/components/pipeline/pipeline-card";
import { CompanyDialog } from "@/components/companies/company-dialog";
import { updateCompanyStage } from "@/server/actions/companies";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { formatCurrency } from "@/lib/utils";
import type { Company, Industry, PipelineStage, User } from "@prisma/client";
import { CompanyStatus } from "@prisma/client";

type CompanyCard = Company & {
  industry: Industry | null;
  owner: Pick<User, "id" | "name" | "image"> | null;
  stage: PipelineStage | null;
  _count: { contacts: number; activities: number; tasks: number };
};

interface PipelineClientProps {
  initialCompanies: CompanyCard[];
  stages: PipelineStage[];
}

export function PipelineClient({ initialCompanies, stages }: PipelineClientProps) {
  const router = useRouter();
  const [companies, setCompanies] = useState(initialCompanies);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<CompanyStatus | null>(null);

  const getCompaniesForStage = useCallback(
    (status: CompanyStatus) => companies.filter((c) => c.status === status),
    [companies]
  );

  const handleDragStart = (e: React.DragEvent, companyId: string) => {
    e.dataTransfer.setData("companyId", companyId);
    setDraggingId(companyId);
  };

  const handleDragOver = (e: React.DragEvent, status: CompanyStatus) => {
    e.preventDefault();
    setDragOverStage(status);
  };

  const handleDrop = async (e: React.DragEvent, targetStatus: CompanyStatus) => {
    e.preventDefault();
    const companyId = e.dataTransfer.getData("companyId");
    const company = companies.find((c) => c.id === companyId);
    if (!company || company.status === targetStatus) {
      setDraggingId(null);
      setDragOverStage(null);
      return;
    }

    // Optimistic update
    setCompanies((prev) =>
      prev.map((c) => (c.id === companyId ? { ...c, status: targetStatus } : c))
    );
    setDraggingId(null);
    setDragOverStage(null);

    try {
      await updateCompanyStage(companyId, targetStatus);
      router.refresh();
    } catch {
      toast.error("Error al mover la empresa");
      setCompanies(initialCompanies);
    }
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setDragOverStage(null);
  };

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between shrink-0"
      >
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Pipeline</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {companies.length} empresa{companies.length !== 1 ? "s" : ""} en el pipeline
          </p>
        </div>
        <Button
          onClick={() => setDialogOpen(true)}
          className="bg-olive-500 hover:bg-olive-600 text-white"
        >
          <Plus className="h-4 w-4" />
          Nueva empresa
        </Button>
      </motion.div>

      {/* Kanban Board */}
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="flex gap-3 pb-4 min-h-full" style={{ minWidth: `${stages.length * 280}px` }}>
            {stages.map((stage, stageIdx) => {
              const stageCompanies = getCompaniesForStage(stage.slug as CompanyStatus);
              const isOver = dragOverStage === stage.slug;
              const stageValue = stageCompanies.reduce(
                (acc, c) => acc + (c.avgContractValue ?? 0),
                0
              );

              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: stageIdx * 0.05 }}
                  className="flex flex-col w-[265px] shrink-0"
                  onDragOver={(e) => handleDragOver(e, stage.slug as CompanyStatus)}
                  onDrop={(e) => handleDrop(e, stage.slug as CompanyStatus)}
                >
                  {/* Column header */}
                  <div
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl mb-2 transition-colors ${
                      isOver
                        ? "bg-olive-500/10 border border-olive-500/30"
                        : "bg-muted/40 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: stage.color }}
                      />
                      <span className="text-xs font-semibold text-foreground truncate max-w-[140px]">
                        {stage.name}
                      </span>
                      <span className="text-xs font-medium text-muted-foreground bg-muted rounded-full w-5 h-5 flex items-center justify-center">
                        {stageCompanies.length}
                      </span>
                    </div>
                    {stageValue > 0 && (
                      <span className="text-xs text-muted-foreground">
                        {formatCurrency(stageValue)}
                      </span>
                    )}
                  </div>

                  {/* Cards */}
                  <div
                    className={`flex-1 space-y-2 rounded-xl p-1 min-h-[200px] transition-colors ${
                      isOver ? "bg-olive-500/5" : ""
                    }`}
                  >
                    <AnimatePresence>
                      {stageCompanies.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-8 text-muted-foreground/50">
                          <Building2 className="h-6 w-6 mb-2" />
                          <p className="text-xs">Sin empresas</p>
                        </div>
                      ) : (
                        stageCompanies.map((company) => (
                          <PipelineCard
                            key={company.id}
                            company={company}
                            isDragging={draggingId === company.id}
                            onDragStart={(e) => handleDragStart(e, company.id)}
                            onDragEnd={handleDragEnd}
                          />
                        ))
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      <CompanyDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
