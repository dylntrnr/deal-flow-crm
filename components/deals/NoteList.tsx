"use client";

import { useState } from "react";
import { formatDate } from "@/lib/utils";
import type { DealNote } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const typeLabels: Record<string, string> = {
  general: "General",
  call: "Call",
  meeting: "Meeting",
  email: "Email",
  dd: "DD",
};

export function NoteList({ dealId, notes, onChanged }: { dealId: string; notes: DealNote[]; onChanged?: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const remove = async (noteId: string) => {
    if (!window.confirm("Delete this note?")) return;
    const res = await fetch(`/api/deals/${dealId}/notes/${noteId}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to delete note");
      return;
    }
    toast.success("Note deleted");
    onChanged?.();
  };

  return (
    <div className="space-y-3">
      {notes.length === 0 && (
        <div className="rounded-lg border border-dashed border-white/10 p-4 text-sm text-gray-400">
          No notes yet.
        </div>
      )}
      {notes.map((note) => (
        <div key={note.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-white/20 text-gray-200">
                {typeLabels[note.noteType || "general"] || "General"}
              </Badge>
              <span className="text-xs text-gray-400">{formatDate(note.createdAt)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setExpanded(expanded === note.id ? null : note.id)}
              >
                {expanded === note.id ? "Collapse" : "Expand"}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => remove(note.id)}>
                Delete
              </Button>
            </div>
          </div>
          <div
            className="mt-3 text-sm text-gray-200"
            dangerouslySetInnerHTML={{
              __html: expanded === note.id ? note.content : note.content.slice(0, 200),
            }}
          />
        </div>
      ))}
    </div>
  );
}
