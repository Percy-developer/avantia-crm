import { getDeals } from "@/server/actions/deals";
import { DealsClient } from "@/components/deals/deals-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Deals" };

export default async function DealsPage() {
  const deals = await getDeals();
  return <DealsClient initialDeals={deals} />;
}
