"use client";

import { useState } from "react";
import { Plus, Mail, Phone, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ContactDialog } from "@/components/contacts/contact-dialog";
import type { Contact, User } from "@prisma/client";

type ContactWithOwner = Contact & {
  owner: Pick<User, "id" | "name"> | null;
};

interface CompanyContactsProps {
  contacts: ContactWithOwner[];
  companyId: string;
}

export function CompanyContacts({ contacts, companyId }: CompanyContactsProps) {
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {contacts.length} contacto{contacts.length !== 1 ? "s" : ""}
        </p>
        <Button size="sm" variant="outline" onClick={() => setDialogOpen(true)}>
          <Plus className="h-4 w-4" />
          Nuevo contacto
        </Button>
      </div>

      {contacts.length === 0 ? (
        <p className="text-center text-sm text-muted-foreground py-8">
          Sin contactos aún
        </p>
      ) : (
        <div className="space-y-2">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center justify-between gap-3 py-3 px-4 bg-card border border-border rounded-xl hover:border-olive-500/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-muted flex items-center justify-center shrink-0">
                  <span className="text-sm font-medium">
                    {contact.firstName[0]}{contact.lastName[0]}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-medium">
                    {contact.firstName} {contact.lastName}
                  </p>
                  {contact.position && (
                    <p className="text-xs text-muted-foreground">{contact.position}</p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {contact.email && (
                  <a href={`mailto:${contact.email}`} className="text-muted-foreground hover:text-foreground transition-colors">
                    <Mail className="h-4 w-4" />
                  </a>
                )}
                {contact.phone && (
                  <a href={`tel:${contact.phone}`} className="text-muted-foreground hover:text-foreground transition-colors">
                    <Phone className="h-4 w-4" />
                  </a>
                )}
                {contact.linkedinUrl && (
                  <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                <Badge
                  variant={contact.status === "ACTIVE" ? "success" : "secondary"}
                  className="border-0 text-xs"
                >
                  {contact.status === "ACTIVE" ? "Activo" : contact.status}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      )}

      <ContactDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        defaultCompanyId={companyId}
      />
    </div>
  );
}
