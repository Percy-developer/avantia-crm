"use client";

import { motion } from "framer-motion";
import { Plus, Handshake, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatCurrency, formatDate, DEAL_STATUS_LABELS } from "@/lib/utils";
import type { Deal, Company, User } from "@prisma/client";
import { DealStatus } from "@prisma/client";

type DealWithRelations = Deal & {
  company: Pick<Company, "id" | "name"> | null;
  owner: Pick<User, "id" | "name"> | null;
};

interface DealsClientProps {
  initialDeals: DealWithRelations[];
}

const STATUS_COLORS: Record<DealStatus, string> = {
  OPEN: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-0",
  WON: "bg-green-500/10 text-green-600 dark:text-green-400 border-0",
  LOST: "bg-red-500/10 text-red-600 dark:text-red-400 border-0",
  ON_HOLD: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-0",
};

export function DealsClient({ initialDeals }: DealsClientProps) {
  const openDeals = initialDeals.filter((d) => d.status === DealStatus.OPEN);
  const wonDeals = initialDeals.filter((d) => d.status === DealStatus.WON);
  const totalPipeline = openDeals.reduce((acc, d) => acc + (d.estimatedValue ?? 0), 0);
  const totalCommissions = openDeals.reduce((acc, d) => acc + (d.expectedCommission ?? 0), 0);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Deals</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {initialDeals.length} deal{initialDeals.length !== 1 ? "s" : ""} registrado{initialDeals.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button className="bg-olive-500 hover:bg-olive-600 text-white">
          <Plus className="h-4 w-4" />
          Nuevo deal
        </Button>
      </motion.div>

      {/* Summary cards */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pipeline total</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(totalPipeline)}</p>
            <p className="text-xs text-muted-foreground">{openDeals.length} abiertos</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Comisiones esperadas</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{formatCurrency(totalCommissions)}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Ganados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-600">{wonDeals.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Tasa de cierre</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {initialDeals.length > 0
                ? `${Math.round((wonDeals.length / initialDeals.length) * 100)}%`
                : "—"}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Deals list */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-3"
      >
        {initialDeals.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground text-sm">
              <Handshake className="h-8 w-8 mx-auto mb-3 opacity-30" />
              Sin deals registrados
            </CardContent>
          </Card>
        ) : (
          initialDeals.map((deal, i) => (
            <motion.div
              key={deal.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{deal.title}</p>
                        <span className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${STATUS_COLORS[deal.status]}`}>
                          {DEAL_STATUS_LABELS[deal.status]}
                        </span>
                      </div>
                      {deal.company && (
                        <p className="text-sm text-muted-foreground">{deal.company.name}</p>
                      )}
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-olive-600 dark:text-olive-400">
                        {formatCurrency(deal.estimatedValue)}
                      </p>
                      {deal.expectedCommission && (
                        <p className="text-xs text-muted-foreground">
                          Comisión: {formatCurrency(deal.expectedCommission)}
                        </p>
                      )}
                    </div>
                  </div>

                  {deal.probability != null && (
                    <div className="mt-3 space-y-1">
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3" />
                          Probabilidad
                        </span>
                        <span className="font-medium">{deal.probability}%</span>
                      </div>
                      <Progress value={deal.probability} className="h-1.5" />
                    </div>
                  )}

                  {deal.expectedCloseDate && (
                    <p className="text-xs text-muted-foreground mt-2">
                      Cierre esperado: {formatDate(deal.expectedCloseDate)}
                    </p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
}
