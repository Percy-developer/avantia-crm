import { LoginForm } from "@/components/auth/login-form";
import { Suspense } from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Iniciar Sesión",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-olive-950/30 via-background to-background" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-olive-500/5 rounded-full blur-3xl" />

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-olive-500 mb-4">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <h1 className="text-2xl font-semibold text-foreground">Avantia CRM</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Representación comercial B2B
          </p>
        </div>

        <Suspense fallback={<div className="h-64 animate-pulse bg-card rounded-2xl" />}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
