"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Loader2, Pin, Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createNote, deleteNote, togglePinNote, updateNote } from "@/server/actions/notes";
import { toast } from "sonner";
import { formatRelativeDate } from "@/lib/utils";
import type { Note, User } from "@prisma/client";

type NoteWithAuthor = Note & {
  author: Pick<User, "id" | "name" | "image"> | null;
};

interface CompanyNotesProps {
  notes: NoteWithAuthor[];
  companyId: string;
}

export function CompanyNotes({ notes, companyId }: CompanyNotesProps) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const handleAdd = async () => {
    if (!content.trim()) return;
    setIsAdding(true);
    try {
      await createNote({ content, companyId });
      setContent("");
      toast.success("Nota agregada");
      router.refresh();
    } catch {
      toast.error("Error al agregar la nota");
    } finally {
      setIsAdding(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteNote(id);
      toast.success("Nota eliminada");
      router.refresh();
    } catch {
      toast.error("Error al eliminar la nota");
    }
  };

  const handleEdit = async (id: string) => {
    if (!editContent.trim()) return;
    try {
      await updateNote(id, editContent);
      setEditingId(null);
      toast.success("Nota actualizada");
      router.refresh();
    } catch {
      toast.error("Error al actualizar la nota");
    }
  };

  const sortedNotes = [...notes].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="space-y-4">
      {/* Add note */}
      <div className="bg-card border border-border rounded-xl p-4 space-y-3">
        <Textarea
          placeholder="Escribe una nota... Soporta Markdown"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="resize-none border-0 bg-transparent p-0 focus-visible:ring-0 placeholder:text-muted-foreground"
          rows={3}
        />
        <div className="flex justify-end">
          <Button
            size="sm"
            onClick={handleAdd}
            disabled={!content.trim() || isAdding}
            className="bg-olive-500 hover:bg-olive-600 text-white"
          >
            {isAdding ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Agregar nota
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Notes list */}
      <AnimatePresence>
        {sortedNotes.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            Sin notas aún. Agrega la primera nota arriba.
          </p>
        ) : (
          sortedNotes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`bg-card border rounded-xl p-4 ${
                note.isPinned
                  ? "border-olive-500/30 bg-olive-500/5"
                  : "border-border"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  {editingId === note.id ? (
                    <div className="space-y-2">
                      <Textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        rows={4}
                        autoFocus
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => handleEdit(note.id)} className="bg-olive-500 hover:bg-olive-600 text-white">
                          Guardar
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                          Cancelar
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm whitespace-pre-wrap">{note.content}</p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs text-muted-foreground">
                      {note.author?.name ?? "Sistema"} · {formatRelativeDate(note.createdAt)}
                    </span>
                    {note.isPinned && (
                      <span className="text-xs text-olive-600 dark:text-olive-400 font-medium">
                        Fijada
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-foreground"
                    onClick={async () => {
                      await togglePinNote(note.id);
                      router.refresh();
                    }}
                  >
                    <Pin className={`h-3.5 w-3.5 ${note.isPinned ? "fill-olive-500 text-olive-500" : ""}`} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-foreground"
                    onClick={() => {
                      setEditingId(note.id);
                      setEditContent(note.content);
                    }}
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-muted-foreground hover:text-destructive"
                    onClick={() => handleDelete(note.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  );
}
