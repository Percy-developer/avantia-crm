import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getCompanies } from "@/server/actions/companies";

export async function GET(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") ?? undefined;
  const status = searchParams.get("status") ?? undefined;
  const page = Number(searchParams.get("page") ?? "1");

  const data = await getCompanies({ search, status: status as never, page });
  return NextResponse.json(data);
}
