import { getCompanies } from "@/server/actions/companies";
import { prisma } from "@/lib/prisma";
import { PipelineClient } from "@/components/pipeline/pipeline-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pipeline" };

export default async function PipelinePage() {
  const [{ companies }, stages] = await Promise.all([
    getCompanies({ pageSize: 500 }),
    prisma.pipelineStage.findMany({ orderBy: { order: "asc" } }),
  ]);

  return <PipelineClient initialCompanies={companies} stages={stages} />;
}
