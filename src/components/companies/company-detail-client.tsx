"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Globe,
  Linkedin,
  MapPin,
  Users,
  Edit,
  Building2,
  Activity,
  CheckSquare,
  FileText,
  Handshake,
  MoreHorizontal,
  Star,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CompanyDialog } from "@/components/companies/company-dialog";
import { LogActivityDialog } from "@/components/companies/log-activity-dialog";
import { CompanyNotes } from "@/components/companies/company-notes";
import { CompanyActivities } from "@/components/companies/company-activities";
import { CompanyTasks } from "@/components/companies/company-tasks";
import { CompanyContacts } from "@/components/companies/company-contacts";
import { CompanyDeals } from "@/components/companies/company-deals";
import {
  STAGE_LABELS,
  STAGE_COLORS,
  formatCurrency,
  formatNumber,
  formatDate,
} from "@/lib/utils";
import { CompanyStatus } from "@prisma/client";
import type { getCompanyById } from "@/server/actions/companies";

type CompanyDetail = NonNullable<Awaited<ReturnType<typeof getCompanyById>>>;

interface CompanyDetailClientProps {
  company: CompanyDetail;
}

export function CompanyDetailClient({ company }: CompanyDetailClientProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [logActivityOpen, setLogActivityOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Back + actions */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <Link href="/companies">
          <Button variant="ghost" size="sm" className="gap-2 text-muted-foreground">
            <ArrowLeft className="h-4 w-4" />
            Empresas
          </Button>
        </Link>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditOpen(true)}
          >
            <Edit className="h-4 w-4" />
            Editar
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="h-9 w-9">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Cambiar etapa</DropdownMenuItem>
              <DropdownMenuItem>Agregar tarea</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLogActivityOpen(true)}>
                Registrar actividad
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </motion.div>

      {/* Header card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-card border border-border rounded-xl p-6"
      >
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-xl bg-olive-500/10 flex items-center justify-center shrink-0">
            <span className="text-olive-600 dark:text-olive-400 font-bold text-2xl">
              {company.name[0]}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-xl font-semibold">{company.name}</h1>
                <div className="flex items-center gap-3 mt-1 flex-wrap">
                  {company.industry && (
                    <span className="text-sm text-muted-foreground">
                      {company.industry.name}
                      {company.subIndustry ? ` · ${company.subIndustry.name}` : ""}
                    </span>
                  )}
                  {(company.city || company.country) && (
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {[company.city, company.country].filter(Boolean).join(", ")}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-md px-2.5 py-1 text-xs font-medium border-0 ${
                    STAGE_COLORS[company.status as CompanyStatus]
                  }`}
                >
                  {STAGE_LABELS[company.status as CompanyStatus]}
                </span>
                {company.icp === "YES" && (
                  <Badge variant="success" className="border-0 gap-1">
                    <Star className="h-3 w-3" />
                    ICP
                  </Badge>
                )}
              </div>
            </div>

            {/* Quick links */}
            <div className="flex items-center gap-3 mt-3">
              {company.website && (
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Globe className="h-3.5 w-3.5" />
                  Website
                </a>
              )}
              {company.linkedinUrl && (
                <a
                  href={company.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
              <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                {company._count.contacts} contacto{company._count.contacts !== 1 ? "s" : ""}
              </span>
            </div>
          </div>
        </div>

        {/* Metrics row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-border">
          <div>
            <p className="text-xs text-muted-foreground">Empleados</p>
            <p className="text-sm font-semibold mt-0.5">{formatNumber(company.employeeCount)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Facturación estimada</p>
            <p className="text-sm font-semibold mt-0.5">{formatCurrency(company.estimatedRevenue)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Ticket promedio</p>
            <p className="text-sm font-semibold mt-0.5">{formatCurrency(company.avgContractValue)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Score estratégico</p>
            <p className="text-sm font-semibold mt-0.5">
              {company.strategicScore != null ? `${company.strategicScore}/100` : "—"}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Tabs defaultValue="activities">
          <TabsList className="mb-4">
            <TabsTrigger value="activities" className="gap-1.5">
              <Activity className="h-3.5 w-3.5" />
              Actividades
            </TabsTrigger>
            <TabsTrigger value="notes" className="gap-1.5">
              <FileText className="h-3.5 w-3.5" />
              Notas
            </TabsTrigger>
            <TabsTrigger value="contacts" className="gap-1.5">
              <Users className="h-3.5 w-3.5" />
              Contactos
            </TabsTrigger>
            <TabsTrigger value="tasks" className="gap-1.5">
              <CheckSquare className="h-3.5 w-3.5" />
              Tareas
            </TabsTrigger>
            <TabsTrigger value="deals" className="gap-1.5">
              <Handshake className="h-3.5 w-3.5" />
              Deals
            </TabsTrigger>
          </TabsList>

          <TabsContent value="activities">
            <CompanyActivities activities={company.activities} companyId={company.id} />
          </TabsContent>
          <TabsContent value="notes">
            <CompanyNotes notes={company.notes} companyId={company.id} />
          </TabsContent>
          <TabsContent value="contacts">
            <CompanyContacts contacts={company.contacts} companyId={company.id} />
          </TabsContent>
          <TabsContent value="tasks">
            <CompanyTasks tasks={company.tasks} companyId={company.id} />
          </TabsContent>
          <TabsContent value="deals">
            <CompanyDeals deals={company.deals} companyId={company.id} />
          </TabsContent>
        </Tabs>
      </motion.div>

      <CompanyDialog open={editOpen} onOpenChange={setEditOpen} company={company} />
      <LogActivityDialog
        open={logActivityOpen}
        onOpenChange={setLogActivityOpen}
        companyId={company.id}
        companyName={company.name}
      />
    </div>
  );
}
