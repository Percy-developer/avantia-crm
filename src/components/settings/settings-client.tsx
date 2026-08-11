"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Users, Kanban, Tag, Plus, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, type RegisterInput } from "@/lib/validations/auth";
import { createUser, toggleUserStatus } from "@/server/actions/users";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";
import type { User, PipelineStage, Industry, SubIndustry } from "@prisma/client";

type IndustryWithSubs = Industry & { subIndustries: SubIndustry[] };

interface SettingsClientProps {
  users: User[];
  stages: PipelineStage[];
  industries: IndustryWithSubs[];
  currentUserRole: string;
}

// ─── Create User Dialog ───────────────────────────────────────────────────────

function CreateUserDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterInput) => {
    setLoading(true);
    try {
      await createUser(data);
      toast.success("Usuario creado. Se enviará el email de bienvenida.");
      reset();
      onOpenChange(false);
      router.refresh();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Error al crear usuario");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Nuevo usuario</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Nombre completo</Label>
            <Input placeholder="Carlos García" {...register("name")} />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label>Email</Label>
            <Input
              type="email"
              placeholder="carlos@avantia.com"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label>Contraseña temporal</Label>
            <Input
              type="password"
              placeholder="Mínimo 8 caracteres"
              {...register("password")}
            />
            {errors.password && (
              <p className="text-xs text-destructive">{errors.password.message}</p>
            )}
          </div>
          <div className="space-y-1.5">
            <Label>Rol</Label>
            <Select
              defaultValue="COMMERCIAL"
              onValueChange={(v) =>
                setValue("role", v as "ADMIN" | "COMMERCIAL")
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="COMMERCIAL">Comercial</SelectItem>
                <SelectItem value="ADMIN">Administrador</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              className="bg-olive-500 hover:bg-olive-600 text-white"
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Crear usuario"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function SettingsClient({
  users,
  stages,
  industries,
  currentUserRole,
}: SettingsClientProps) {
  const router = useRouter();
  const isAdmin = currentUserRole === "ADMIN";
  const [createUserOpen, setCreateUserOpen] = useState(false);

  const handleToggleUser = async (userId: string, name: string) => {
    try {
      await toggleUserStatus(userId);
      toast.success(`Usuario ${name} actualizado`);
      router.refresh();
    } catch (e: unknown) {
      toast.error(e instanceof Error ? e.message : "Error");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-semibold tracking-tight">Configuración</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Administra usuarios, etapas e industrias
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Tabs defaultValue="users">
          <TabsList>
            <TabsTrigger value="users" className="gap-1.5">
              <Users className="h-3.5 w-3.5" />
              Usuarios
            </TabsTrigger>
            <TabsTrigger value="stages" className="gap-1.5">
              <Kanban className="h-3.5 w-3.5" />
              Etapas
            </TabsTrigger>
            <TabsTrigger value="industries" className="gap-1.5">
              <Tag className="h-3.5 w-3.5" />
              Industrias
            </TabsTrigger>
          </TabsList>

          {/* ─── Users ─── */}
          <TabsContent value="users">
            <Card className="mt-4">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="h-4 w-4" />
                  Usuarios del sistema
                </CardTitle>
                {isAdmin && (
                  <Button
                    size="sm"
                    onClick={() => setCreateUserOpen(true)}
                    className="bg-olive-500 hover:bg-olive-600 text-white"
                  >
                    <Plus className="h-4 w-4" />
                    Nuevo usuario
                  </Button>
                )}
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between px-6 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-olive-500/10 flex items-center justify-center">
                          <span className="text-olive-600 dark:text-olive-400 font-semibold text-sm">
                            {user.name?.[0]?.toUpperCase() ?? "U"}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge
                          className={`border-0 text-xs ${
                            user.role === "ADMIN"
                              ? "bg-olive-500/10 text-olive-600 dark:text-olive-400"
                              : "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          }`}
                        >
                          {user.role === "ADMIN" ? "Admin" : "Comercial"}
                        </Badge>
                        <Badge
                          className={`border-0 text-xs ${
                            user.isActive
                              ? "bg-green-500/10 text-green-600"
                              : "bg-red-500/10 text-red-600"
                          }`}
                        >
                          {user.isActive ? "Activo" : "Inactivo"}
                        </Badge>
                        <span className="text-xs text-muted-foreground hidden sm:inline">
                          {formatDate(user.createdAt)}
                        </span>
                        {isAdmin && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs"
                            onClick={() =>
                              handleToggleUser(user.id, user.name ?? "Usuario")
                            }
                          >
                            {user.isActive ? "Desactivar" : "Activar"}
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ─── Pipeline Stages ─── */}
          <TabsContent value="stages">
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Kanban className="h-4 w-4" />
                  Etapas del Pipeline
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {stages.map((stage) => (
                    <div
                      key={stage.id}
                      className="flex items-center justify-between px-6 py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-3 h-3 rounded-full shrink-0"
                          style={{ backgroundColor: stage.color }}
                        />
                        <span className="text-sm font-medium">{stage.name}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground font-mono hidden sm:inline">
                          {stage.slug}
                        </span>
                        <Badge className="bg-muted text-muted-foreground border-0 text-xs">
                          #{stage.order}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* ─── Industries ─── */}
          <TabsContent value="industries">
            <Card className="mt-4">
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Industrias y Sub-industrias
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-border">
                  {industries.map((industry) => (
                    <div key={industry.id} className="px-6 py-3">
                      <p className="text-sm font-semibold">{industry.name}</p>
                      {industry.subIndustries.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {industry.subIndustries.map((sub) => (
                            <Badge
                              key={sub.id}
                              variant="outline"
                              className="text-xs"
                            >
                              {sub.name}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Dialogs */}
      <CreateUserDialog open={createUserOpen} onOpenChange={setCreateUserOpen} />
    </div>
  );
}
