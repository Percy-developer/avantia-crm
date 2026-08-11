import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-background">
      <div className="text-center">
        <h1 className="text-7xl font-bold text-olive-500">404</h1>
        <p className="text-xl font-semibold mt-2">Página no encontrada</p>
        <p className="text-muted-foreground text-sm mt-1">
          La página que buscas no existe o fue movida.
        </p>
      </div>
      <Button asChild className="bg-olive-500 hover:bg-olive-600 text-white">
        <Link href="/dashboard">Volver al Dashboard</Link>
      </Button>
    </div>
  );
}
