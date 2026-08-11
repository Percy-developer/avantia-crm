"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Users,
  TrendingUp,
  Handshake,
  DollarSign,
  Percent,
  Activity,
  CheckSquare,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PipelineFunnelChart } from "@/components/dashboard/pipeline-funnel-chart";
import { formatCurrency, formatRelativeDate, STAGE_LABELS, STAGE_COLORS } from "@/lib/utils";
import type { getDashboardStats } from "@/server/actions/dashboard";
import { CompanyStatus } from "@prisma/client";

type Stats = Awaited<ReturnType<typeof getDashboardStats>>;

interface DashboardClientProps {
  stats: Stats;
}

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon: React.ElementType;
  trend?: string;
  iconColor?: string;
}

function StatCard({ title, value, description, icon: Icon, iconColor = "text-olive-500" }: StatCardProps) {
  return (
    <motion.div variants={item}>
      <Card className="hover:shadow-md transition-shadow duration-200">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
          <div className={`p-2 rounded-lg bg-muted ${iconColor}`}>
            <Icon className="h-4 w-4" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{value}</div>
          {description && (
            <p className="text-xs text-muted-foreground mt-1">{description}</p>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}

export function DashboardClient({ stats }: DashboardClientProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Resumen ejecutivo de tu pipeline comercial
        </p>
      </motion.div>

      {/* KPI Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard
          title="Empresas totales"
          value={stats.totalCompanies}
          description="En el sistema"
          icon={Building2}
        />
        <StatCard
          title="Contactos"
          value={stats.totalContacts}
          description="Personas registradas"
          icon={Users}
          iconColor="text-blue-500"
        />
        <StatCard
          title="Leads activos"
          value={stats.totalLeads}
          description="En proceso"
          icon={TrendingUp}
          iconColor="text-amber-500"
        />
        <StatCard
          title="Clientes representados"
          value={stats.representedClients}
          description={`${stats.conversionRate}% de conversión`}
          icon={Handshake}
          iconColor="text-green-500"
        />
        <StatCard
          title="Valor del Pipeline"
          value={formatCurrency(stats.pipelineValue)}
          description="Deals abiertos"
          icon={DollarSign}
          iconColor="text-olive-500"
        />
        <StatCard
          title="Comisiones esperadas"
          value={formatCurrency(stats.expectedCommissions)}
          description="En negociación"
          icon={Percent}
          iconColor="text-violet-500"
        />
        <StatCard
          title="Tasa de conversión"
          value={`${stats.conversionRate}%`}
          description="Lead → Cliente"
          icon={TrendingUp}
          iconColor="text-orange-500"
        />
        <StatCard
          title="Tareas pendientes"
          value={stats.tasksDue.length}
          description="Próximos 7 días"
          icon={CheckSquare}
          iconColor="text-red-500"
        />
      </motion.div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pipeline funnel */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Pipeline por Etapa</CardTitle>
            </CardHeader>
            <CardContent>
              <PipelineFunnelChart data={stats.pipelineChartData} />
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Actividad Reciente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {stats.recentActivities.length === 0 ? (
                <p className="text-sm text-muted-foreground">Sin actividades recientes</p>
              ) : (
                stats.recentActivities.slice(0, 8).map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs font-medium">
                        {activity.user?.name?.[0] ?? "S"}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{activity.title}</p>
                      {activity.company && (
                        <p className="text-xs text-muted-foreground truncate">
                          {activity.company.name}
                        </p>
                      )}
                      <p className="text-xs text-muted-foreground">
                        {formatRelativeDate(activity.createdAt)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Tasks & Pipeline status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming tasks */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CheckSquare className="h-4 w-4" />
                Tareas próximas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {stats.tasksDue.length === 0 ? (
                <p className="text-sm text-muted-foreground">Sin tareas pendientes</p>
              ) : (
                stats.tasksDue.map((task) => (
                  <div key={task.id} className="flex items-center justify-between gap-3 py-1">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{task.title}</p>
                      {task.company && (
                        <p className="text-xs text-muted-foreground">{task.company.name}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Badge
                        className={
                          task.priority === "URGENT"
                            ? "bg-red-500/10 text-red-600 border-0"
                            : task.priority === "HIGH"
                            ? "bg-orange-500/10 text-orange-600 border-0"
                            : "bg-muted text-muted-foreground border-0"
                        }
                      >
                        {task.priority}
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Pipeline distribution */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.4 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Distribución del Pipeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {stats.pipelineChartData
                .filter((d) => d.count > 0)
                .slice(0, 8)
                .map((d) => (
                  <div key={d.status} className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span
                        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium border-0 ${STAGE_COLORS[d.status as CompanyStatus]}`}
                      >
                        {d.stage}
                      </span>
                    </div>
                    <span className="text-sm font-semibold tabular-nums">{d.count}</span>
                  </div>
                ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
