"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Filter, Building2, Globe, MapPin, Users, Upload, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CompanyDialog } from "@/components/companies/company-dialog";
import { ImportDialog } from "@/components/companies/import-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { exportCompaniesToExcel, exportCompaniesToCSV } from "@/lib/import-export";
import { STAGE_LABELS, STAGE_COLORS, formatCurrency } from "@/lib/utils";
import { useRouter } from "next/navigation";
import type { Company, Industry, PipelineStage, User } from "@prisma/client";
import { CompanyStatus } from "@prisma/client";

type CompanyWithRelations = Company & {
  industry: Industry | null;
  owner: Pick<User, "id" | "name" | "image"> | null;
  stage: PipelineStage | null;
  _count: { contacts: number; activities: number; tasks: number };
};

interface CompaniesClientProps {
  initialCompanies: CompanyWithRelations[];
  total: number;
}

export function CompaniesClient({ initialCompanies, total }: CompaniesClientProps) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [importOpen, setImportOpen] = useState(false);

  const filtered = initialCompanies.filter(
    (c) =>
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.city?.toLowerCase().includes(search.toLowerCase()) ||
      c.country?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Empresas</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {total} empresa{total !== 1 ? "s" : ""} registrada{total !== 1 ? "s" : ""}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4" />
                Exportar
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => exportCompaniesToExcel(initialCompanies as never)}>
                Exportar Excel (.xlsx)
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => exportCompaniesToCSV(initialCompanies as never)}>
                Exportar CSV (.csv)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="sm" onClick={() => setImportOpen(true)}>
            <Upload className="h-4 w-4" />
            Importar
          </Button>
          <Button
            onClick={() => setDialogOpen(true)}
            className="bg-olive-500 hover:bg-olive-600 text-white"
          >
            <Plus className="h-4 w-4" />
            Nueva empresa
          </Button>
        </div>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-3"
      >
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar empresas..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Button variant="outline" size="sm">
          <Filter className="h-4 w-4" />
          Filtros
        </Button>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                    Empresa
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                    Industria
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                    Ubicación
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                    Ticket Promedio
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                    Etapa
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                    Contactos
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden xl:table-cell">
                    ICP
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-12 text-center text-muted-foreground text-sm">
                      <Building2 className="h-8 w-8 mx-auto mb-3 opacity-30" />
                      No hay empresas que coincidan
                    </td>
                  </tr>
                ) : (
                  filtered.map((company, i) => (
                    <motion.tr
                      key={company.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      onClick={() => router.push(`/companies/${company.id}`)}
                      className="border-b border-border/50 hover:bg-muted/30 cursor-pointer transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-olive-500/10 flex items-center justify-center shrink-0">
                            <span className="text-olive-600 dark:text-olive-400 font-semibold text-xs">
                              {company.name[0]}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">{company.name}</p>
                            {company.website && (
                              <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                <Globe className="h-3 w-3" />
                                {company.website.replace(/^https?:\/\//, "")}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="text-sm text-muted-foreground">
                          {company.industry?.name ?? "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        {company.city || company.country ? (
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {[company.city, company.country].filter(Boolean).join(", ")}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-sm font-medium">
                          {formatCurrency(company.avgContractValue)}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium border-0 ${
                            STAGE_COLORS[company.status as CompanyStatus]
                          }`}
                        >
                          {STAGE_LABELS[company.status as CompanyStatus]}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {company._count.contacts}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden xl:table-cell">
                        <Badge
                          variant={
                            company.icp === "YES"
                              ? "success"
                              : company.icp === "POTENTIAL"
                              ? "warning"
                              : "secondary"
                          }
                          className="border-0"
                        >
                          {company.icp === "YES"
                            ? "ICP"
                            : company.icp === "POTENTIAL"
                            ? "Potencial"
                            : "No ICP"}
                        </Badge>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      <CompanyDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      <ImportDialog open={importOpen} onOpenChange={setImportOpen} />
    </div>
  );
}
