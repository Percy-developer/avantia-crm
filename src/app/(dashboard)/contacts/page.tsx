import { getContacts } from "@/server/actions/contacts";
import { ContactsClient } from "@/components/contacts/contacts-client";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Contactos" };

export default async function ContactsPage() {
  const { contacts, total } = await getContacts({ pageSize: 100 });
  return <ContactsClient initialContacts={contacts} total={total} />;
}
