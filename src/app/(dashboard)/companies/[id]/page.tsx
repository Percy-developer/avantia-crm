import { getCompanyById } from "@/server/actions/companies";
import { CompanyDetailClient } from "@/components/companies/company-detail-client";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const company = await getCompanyById(id);
  return { title: company?.name ?? "Empresa" };
}

export default async function CompanyDetailPage({ params }: Props) {
  const { id } = await params;
  const company = await getCompanyById(id);
  if (!company) notFound();
  return <CompanyDetailClient company={company} />;
}
