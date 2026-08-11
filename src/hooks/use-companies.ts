"use client";

import { useQuery } from "@tanstack/react-query";

interface UseCompaniesOptions {
  search?: string;
  status?: string;
  page?: number;
}

export function useCompanies(options: UseCompaniesOptions = {}) {
  const { search, status, page = 1 } = options;

  return useQuery({
    queryKey: ["companies", { search, status, page }],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (status) params.set("status", status);
      params.set("page", String(page));

      const res = await fetch(`/api/companies?${params.toString()}`);
      if (!res.ok) throw new Error("Error fetching companies");
      return res.json();
    },
    staleTime: 30 * 1000,
  });
}
