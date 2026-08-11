import { getCompanies } from "@/server/actions/companies";
import { CompaniesClient } from "@/components/companies/companies-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Empresas" };

export default async function CompaniesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: string; page?: string }>;
}) {
  const params = await searchParams;
  const { companies, total } = await getCompanies({
    search: params.search,
    status: params.status as never,
    page: params.page ? Number(params.page) : 1,
  });

  return <CompaniesClient initialCompanies={companies} total={total} />;
}
