"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Mail, Phone, Linkedin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ContactDialog } from "@/components/contacts/contact-dialog";
import type { Contact, Company, User } from "@prisma/client";

type ContactWithRelations = Contact & {
  company: Pick<Company, "id" | "name"> | null;
  owner: Pick<User, "id" | "name"> | null;
};

interface ContactsClientProps {
  initialContacts: ContactWithRelations[];
  total: number;
}

export function ContactsClient({ initialContacts, total }: ContactsClientProps) {
  const [search, setSearch] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  const filtered = initialContacts.filter(
    (c) =>
      !search ||
      `${c.firstName} ${c.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase()) ||
      c.position?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Contactos</h1>
          <p className="text-muted-foreground text-sm mt-1">
            {total} contacto{total !== 1 ? "s" : ""} registrado{total !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          onClick={() => setDialogOpen(true)}
          className="bg-olive-500 hover:bg-olive-600 text-white"
        >
          <Plus className="h-4 w-4" />
          Nuevo contacto
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-3"
      >
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Buscar contactos..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
      >
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                    Contacto
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                    Empresa
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden md:table-cell">
                    Email
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                    Teléfono
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground">
                    Estado
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-medium text-muted-foreground hidden lg:table-cell">
                    Canales
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-12 text-center text-muted-foreground text-sm">
                      <Users className="h-8 w-8 mx-auto mb-3 opacity-30" />
                      No hay contactos que coincidan
                    </td>
                  </tr>
                ) : (
                  filtered.map((contact, i) => (
                    <motion.tr
                      key={contact.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                            <span className="text-xs font-medium">
                              {contact.firstName[0]}{contact.lastName[0]}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-sm">
                              {contact.firstName} {contact.lastName}
                            </p>
                            {contact.position && (
                              <p className="text-xs text-muted-foreground">{contact.position}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="text-sm text-muted-foreground">
                          {contact.company?.name ?? "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        {contact.email ? (
                          <a
                            href={`mailto:${contact.email}`}
                            className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1"
                          >
                            <Mail className="h-3 w-3" />
                            {contact.email}
                          </a>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-sm text-muted-foreground">
                          {contact.phone ?? "—"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant={contact.status === "ACTIVE" ? "success" : "secondary"}
                          className="border-0"
                        >
                          {contact.status === "ACTIVE" ? "Activo" : "Inactivo"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <div className="flex items-center gap-2">
                          {contact.email && <Mail className="h-3.5 w-3.5 text-muted-foreground" />}
                          {contact.phone && <Phone className="h-3.5 w-3.5 text-muted-foreground" />}
                          {contact.linkedinUrl && <Linkedin className="h-3.5 w-3.5 text-muted-foreground" />}
                        </div>
                      </td>
                    </motion.tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </motion.div>

      <ContactDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}
