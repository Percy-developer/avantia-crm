"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Globe, Users, MapPin, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/utils";
import type { Company, Industry, PipelineStage, User } from "@prisma/client";

type CompanyCard = Company & {
  industry: Industry | null;
  owner: Pick<User, "id" | "name" | "image"> | null;
  stage: PipelineStage | null;
  _count: { contacts: number; activities: number; tasks: number };
};

interface PipelineCardProps {
  company: CompanyCard;
  isDragging: boolean;
  onDragStart: (e: React.DragEvent) => void;
  onDragEnd: () => void;
}

export function PipelineCard({
  company,
  isDragging,
  onDragStart,
  onDragEnd,
}: PipelineCardProps) {
  const router = useRouter();

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: isDragging ? 0.5 : 1, scale: isDragging ? 0.98 : 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      // Use a wrapper div for HTML5 drag so we don't conflict with Framer Motion's drag
      style={{ position: "relative" }}
    >
      <div
        draggable
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
        onClick={() => router.push(`/companies/${company.id}`)}
        className={`bg-card border rounded-xl p-3 cursor-pointer select-none transition-shadow hover:shadow-md hover:border-olive-500/20 ${
          isDragging
            ? "shadow-xl border-olive-500/30"
            : "border-border"
        }`}
      >
      {/* Company name + ICP */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-md bg-olive-500/10 flex items-center justify-center shrink-0">
            <span className="text-olive-600 dark:text-olive-400 font-bold text-xs">
              {company.name[0]}
            </span>
          </div>
          <span className="text-sm font-semibold truncate">{company.name}</span>
        </div>
        {company.icp === "YES" && (
          <Star className="h-3.5 w-3.5 text-olive-500 fill-olive-500 shrink-0 mt-0.5" />
        )}
      </div>

      {/* Industry */}
      {company.industry && (
        <p className="text-xs text-muted-foreground mb-2 truncate">
          {company.industry.name}
        </p>
      )}

      {/* Location */}
      {(company.city || company.country) && (
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
          <MapPin className="h-3 w-3 shrink-0" />
          <span className="truncate">
            {[company.city, company.country].filter(Boolean).join(", ")}
          </span>
        </div>
      )}

      {/* Value */}
      {company.avgContractValue && (
        <p className="text-xs font-semibold text-olive-600 dark:text-olive-400 mb-2">
          {formatCurrency(company.avgContractValue)}
        </p>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between mt-2 pt-2 border-t border-border/50">
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Users className="h-3 w-3" />
          {company._count.contacts}
        </div>
        {company.strategicScore != null && company.strategicScore > 0 && (
          <Badge
            className={`text-xs border-0 ${
              company.strategicScore >= 80
                ? "bg-green-500/10 text-green-600"
                : company.strategicScore >= 60
                ? "bg-amber-500/10 text-amber-600"
                : "bg-muted text-muted-foreground"
            }`}
          >
            Score: {company.strategicScore}
          </Badge>
        )}
        {company.owner && (
          <div className="w-5 h-5 rounded-full bg-muted flex items-center justify-center">
            <span className="text-xs">{company.owner.name?.[0]}</span>
          </div>
        )}
      </div>
      </div>
    </motion.div>
  );
}
