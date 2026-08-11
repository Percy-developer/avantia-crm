import * as XLSX from "xlsx";
import type { Company, Industry } from "@prisma/client";

// ─── EXPORT ──────────────────────────────────────────────────────────────────

type CompanyWithIndustry = Company & { industry: Industry | null };

export function exportCompaniesToExcel(companies: CompanyWithIndustry[]): void {
  const rows = companies.map((c) => ({
    Nombre: c.name,
    Industria: c.industry?.name ?? "",
    País: c.country ?? "",
    Ciudad: c.city ?? "",
    Empleados: c.employeeCount ?? "",
    "Facturación estimada": c.estimatedRevenue ?? "",
    "Ticket promedio": c.avgContractValue ?? "",
    "Tipo de empresa": c.companyType ?? "",
    ICP: c.icp,
    Estado: c.status,
    "Score estratégico": c.strategicScore ?? "",
    "Sitio web": c.website ?? "",
    LinkedIn: c.linkedinUrl ?? "",
    Descripción: c.description ?? "",
    Observaciones: c.observations ?? "",
    "Fecha creación": c.createdAt.toISOString(),
    "Última actualización": c.updatedAt.toISOString(),
  }));

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);

  // Column widths
  ws["!cols"] = [
    { wch: 30 }, { wch: 20 }, { wch: 15 }, { wch: 15 },
    { wch: 12 }, { wch: 20 }, { wch: 18 }, { wch: 16 },
    { wch: 10 }, { wch: 22 }, { wch: 18 }, { wch: 30 },
    { wch: 40 }, { wch: 40 }, { wch: 40 }, { wch: 22 }, { wch: 22 },
  ];

  XLSX.utils.book_append_sheet(wb, ws, "Empresas");
  XLSX.writeFile(wb, "avantia-empresas.xlsx");
}

export function exportCompaniesToCSV(companies: CompanyWithIndustry[]): void {
  const rows = companies.map((c) => ({
    Nombre: c.name,
    Industria: c.industry?.name ?? "",
    País: c.country ?? "",
    Ciudad: c.city ?? "",
    Estado: c.status,
    "Ticket promedio": c.avgContractValue ?? "",
    ICP: c.icp,
    "Sitio web": c.website ?? "",
  }));

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.json_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, "Empresas");
  XLSX.writeFile(wb, "avantia-empresas.csv", { bookType: "csv" });
}

// ─── IMPORT ──────────────────────────────────────────────────────────────────

export interface ImportedCompanyRow {
  name: string;
  website?: string;
  linkedinUrl?: string;
  country?: string;
  city?: string;
  employeeCount?: number;
  estimatedRevenue?: number;
  avgContractValue?: number;
  description?: string;
  industryName?: string;
  errors: string[];
}

export function parseImportFile(file: File): Promise<ImportedCompanyRow[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const wb = XLSX.read(data, { type: "array" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json<Record<string, unknown>>(ws);

        const rows: ImportedCompanyRow[] = json.map((row) => {
          const errors: string[] = [];
          const name = String(row["Nombre"] ?? row["name"] ?? "").trim();
          if (!name) errors.push("Nombre requerido");

          return {
            name,
            website: row["Sitio web"] ? String(row["Sitio web"]) : undefined,
            linkedinUrl: row["LinkedIn"] ? String(row["LinkedIn"]) : undefined,
            country: row["País"] ? String(row["País"]) : undefined,
            city: row["Ciudad"] ? String(row["Ciudad"]) : undefined,
            employeeCount: row["Empleados"] ? Number(row["Empleados"]) : undefined,
            estimatedRevenue: row["Facturación estimada"]
              ? Number(row["Facturación estimada"])
              : undefined,
            avgContractValue: row["Ticket promedio"]
              ? Number(row["Ticket promedio"])
              : undefined,
            description: row["Descripción"] ? String(row["Descripción"]) : undefined,
            industryName: row["Industria"] ? String(row["Industria"]) : undefined,
            errors,
          };
        });

        resolve(rows);
      } catch (err) {
        reject(err);
      }
    };

    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
}
