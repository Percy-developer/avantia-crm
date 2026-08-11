"use client";

import { useState } from "react";
import { Plus, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DealDialog } from "@/components/deals/deal-dialog";
import { formatCurrency, formatDate, DEAL_STATUS_LABELS } from "@/lib/utils";
import type { Deal, User } from "@prisma/client";
import { DealStatus } from "@prisma/client";

type DealWithOwner = Deal & {
  owner: Pick<User, "id" | "name"> | null;
};

interface CompanyDealsProps {
  deals: DealWithOwner[];
  companyId: string;
}

const STATUS_COLORS: Record<DealStatus, string> = {
  OPEN: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  WON: "bg-green-500/10 text-green-600 dark:text-green-400",
  LOST: "bg-red-500/10 text-red-600 dark:text-red-400",
  ON_HOLD: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
};

export function CompanyDeals({ deals, companyId }: CompanyDealsProps) {
  const [dealDialogOpen, setDealDialogOpen] = useState(false);

  const totalValue = deals
    .filter((d) => d.status === DealStatus.OPEN)
    .reduce((acc, d) => acc + (d.estimatedValue ?? 0), 0);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            {deals.length} deal{deals.length !== 1 ? "s" : ""}
          </p>
          {totalValue > 0 && (
            <p className="text-sm font-semibold">
              {formatCurrency(totalValue)} en pipeline
            </p>
          )}
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setDealDialogOpen(true)}
        >
          <Plus className="h-4 w-4" />
          Nuevo deal
        </Button>
      </div>

      {deals.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground py-8">
          Sin deals registrados
        </p>
      ) : (
        <div className="space-y-3">
          {deals.map((deal) => (
            <div
              key={deal.id}
              className="bg-card border border-border rounded-xl p-4 space-y-3 hover:border-olive-500/20 transition-colors"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium text-sm">{deal.title}</p>
                  {deal.expectedCloseDate && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Cierre esperado: {formatDate(deal.expectedCloseDate)}
                    </p>
                  )}
                </div>
                <span
                  className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium border-0 ${STATUS_COLORS[deal.status]}`}
                >
                  {DEAL_STATUS_LABELS[deal.status]}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">Valor estimado</p>
                  <p className="text-sm font-semibold mt-0.5">
                    {formatCurrency(deal.estimatedValue)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">
                    Comisión esperada
                  </p>
                  <p className="text-sm font-semibold mt-0.5">
                    {formatCurrency(deal.expectedCommission)}
                  </p>
                </div>
              </div>

              {deal.probability != null && (
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      Probabilidad
                    </p>
                    <span className="text-xs font-medium">
                      {deal.probability}%
                    </span>
                  </div>
                  <Progress value={deal.probability} className="h-1.5" />
                </div>
              )}

              {deal.notes && (
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {deal.notes}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      <DealDialog
        open={dealDialogOpen}
        onOpenChange={setDealDialogOpen}
        companyId={companyId}
      />
    </div>
  );
}
