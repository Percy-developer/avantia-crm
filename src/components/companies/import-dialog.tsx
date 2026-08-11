"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Upload, FileSpreadsheet, CheckCircle, AlertCircle, Loader2, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { parseImportFile } from "@/lib/import-export";
import { importCompanies } from "@/server/actions/import";
import { toast } from "sonner";
import type { ImportedCompanyRow } from "@/lib/import-export";

interface ImportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type Step = "upload" | "preview" | "importing" | "done";

export function ImportDialog({ open, onOpenChange }: ImportDialogProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<Step>("upload");
  const [rows, setRows] = useState<ImportedCompanyRow[]>([]);
  const [result, setResult] = useState<{ created: number; skipped: number } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = async (file: File) => {
    try {
      const parsed = await parseImportFile(file);
      setRows(parsed);
      setStep("preview");
    } catch {
      toast.error("Error al leer el archivo. Verifica el formato.");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleImport = async () => {
    setStep("importing");
    try {
      const res = await importCompanies(rows);
      setResult(res);
      setStep("done");
      router.refresh();
    } catch {
      toast.error("Error durante la importación");
      setStep("preview");
    }
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
      setStep("upload");
      setRows([]);
      setResult(null);
    }, 300);
  };

  const validRows = rows.filter((r) => r.errors.length === 0);
  const invalidRows = rows.filter((r) => r.errors.length > 0);

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileSpreadsheet className="h-5 w-5 text-olive-500" />
            Importar empresas
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto">
          {/* Upload step */}
          {step === "upload" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 py-2"
            >
              <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
                  isDragging
                    ? "border-olive-500 bg-olive-500/5"
                    : "border-border hover:border-olive-500/50 hover:bg-muted/30"
                }`}
              >
                <Upload className="h-8 w-8 mx-auto mb-3 text-muted-foreground" />
                <p className="font-medium text-sm">
                  Arrastra tu archivo aquí o haz clic para seleccionar
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Soporta Excel (.xlsx, .xls) y CSV (.csv)
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleFile(file);
                  }}
                />
              </div>

              <div className="bg-muted/40 rounded-xl p-4 space-y-2">
                <p className="text-sm font-medium">Columnas esperadas:</p>
                <div className="flex flex-wrap gap-1.5">
                  {["Nombre*", "Industria", "País", "Ciudad", "Empleados",
                    "Facturación estimada", "Ticket promedio", "Sitio web",
                    "LinkedIn", "Descripción"].map((col) => (
                    <Badge key={col} variant="outline" className="text-xs">
                      {col}
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">* Requerido</p>
              </div>
            </motion.div>
          )}

          {/* Preview step */}
          {step === "preview" && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 py-2"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="font-medium">{validRows.length} válidas</span>
                </div>
                {invalidRows.length > 0 && (
                  <div className="flex items-center gap-2 text-sm">
                    <AlertCircle className="h-4 w-4 text-red-500" />
                    <span className="font-medium text-red-600">{invalidRows.length} con errores</span>
                  </div>
                )}
              </div>

              <div className="border border-border rounded-xl overflow-hidden">
                <div className="bg-muted/30 px-4 py-2.5 grid grid-cols-4 text-xs font-medium text-muted-foreground">
                  <span>Nombre</span>
                  <span>País / Ciudad</span>
                  <span>Industria</span>
                  <span>Estado</span>
                </div>
                <div className="divide-y divide-border max-h-64 overflow-y-auto">
                  {rows.slice(0, 50).map((row, i) => (
                    <div
                      key={i}
                      className={`px-4 py-2 grid grid-cols-4 text-sm ${
                        row.errors.length > 0 ? "bg-red-500/5" : ""
                      }`}
                    >
                      <span className="truncate font-medium">{row.name || "—"}</span>
                      <span className="truncate text-muted-foreground">
                        {[row.country, row.city].filter(Boolean).join(", ") || "—"}
                      </span>
                      <span className="truncate text-muted-foreground">
                        {row.industryName || "—"}
                      </span>
                      <span>
                        {row.errors.length > 0 ? (
                          <span className="text-red-500 text-xs">{row.errors[0]}</span>
                        ) : (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {rows.length > 50 && (
                <p className="text-xs text-muted-foreground text-center">
                  Mostrando 50 de {rows.length} filas
                </p>
              )}
            </motion.div>
          )}

          {/* Importing */}
          {step === "importing" && (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <Loader2 className="h-8 w-8 animate-spin text-olive-500" />
              <p className="text-sm font-medium">Importando {validRows.length} empresas...</p>
              <p className="text-xs text-muted-foreground">Esto puede tomar unos segundos</p>
            </div>
          )}

          {/* Done */}
          {step === "done" && result && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12 gap-4"
            >
              <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
              <div className="text-center">
                <p className="text-xl font-bold">{result.created} empresas importadas</p>
                {result.skipped > 0 && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {result.skipped} omitidas (ya existían)
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </div>

        <DialogFooter className="mt-4">
          {step === "upload" && (
            <Button variant="outline" onClick={handleClose}>Cancelar</Button>
          )}
          {step === "preview" && (
            <>
              <Button variant="outline" onClick={() => setStep("upload")}>
                Volver
              </Button>
              <Button
                onClick={handleImport}
                disabled={validRows.length === 0}
                className="bg-olive-500 hover:bg-olive-600 text-white"
              >
                Importar {validRows.length} empresa{validRows.length !== 1 ? "s" : ""}
              </Button>
            </>
          )}
          {step === "done" && (
            <Button onClick={handleClose} className="bg-olive-500 hover:bg-olive-600 text-white">
              Cerrar
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
