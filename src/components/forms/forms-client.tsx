"use client";

import { motion } from "framer-motion";
import { ClipboardList, Mail, Building2, CheckCircle, XCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate, formatCurrency } from "@/lib/utils";
import Link from "next/link";
import type { FormResponse, Company } from "@prisma/client";

type FormResponseWithCompany = FormResponse & {
  company: Pick<Company, "id" | "name"> | null;
};

interface FormsClientProps {
  initialResponses: FormResponseWithCompany[];
}

export function FormsClient({ initialResponses }: FormsClientProps) {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-semibold tracking-tight">Formularios</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Respuestas del formulario de diagnóstico
        </p>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-4"
      >
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Total recibidos</p>
            <p className="text-2xl font-bold mt-1">{initialResponses.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Procesados</p>
            <p className="text-2xl font-bold mt-1 text-green-600">
              {initialResponses.filter((r) => r.processed).length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <p className="text-sm text-muted-foreground">Pendientes</p>
            <p className="text-2xl font-bold mt-1 text-amber-600">
              {initialResponses.filter((r) => !r.processed).length}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* List */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="space-y-3"
      >
        {initialResponses.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground text-sm">
              <ClipboardList className="h-8 w-8 mx-auto mb-3 opacity-30" />
              Sin respuestas de formularios
            </CardContent>
          </Card>
        ) : (
          initialResponses.map((response, i) => (
            <motion.div
              key={response.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="font-semibold">{response.name}</p>
                        {response.processed ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <XCircle className="h-4 w-4 text-amber-500" />
                        )}
                        <Badge
                          className={`border-0 text-xs ${response.processed ? "bg-green-500/10 text-green-600" : "bg-amber-500/10 text-amber-600"}`}
                        >
                          {response.processed ? "Procesado" : "Pendiente"}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1 flex-wrap">
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {response.email}
                        </span>
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {response.companyName}
                        </span>
                        {response.avgContractValue && (
                          <span>{formatCurrency(response.avgContractValue)}</span>
                        )}
                      </div>

                      {response.diagnosisResult && (
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                          {response.diagnosisResult}
                        </p>
                      )}

                      {response.company && (
                        <Link
                          href={`/companies/${response.company.id}`}
                          className="inline-flex items-center gap-1 text-xs text-olive-600 dark:text-olive-400 hover:underline mt-1"
                        >
                          <Building2 className="h-3 w-3" />
                          Ver empresa: {response.company.name}
                        </Link>
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground shrink-0">
                      {formatDate(response.createdAt)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
}
