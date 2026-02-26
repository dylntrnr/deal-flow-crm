"use client";

import { useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { NOTE_TYPES } from "@/lib/constants";

export function NoteEditor({ dealId, onAdded }: { dealId: string; onAdded?: () => void }) {
  const [noteType, setNoteType] = useState("general");
  const editor = useEditor({
    extensions: [StarterKit],
    content: "",
  });

  const submit = async () => {
    const content = editor?.getHTML() ?? "";
    if (!content || content === "<p></p>") {
      toast.error("Note is empty");
      return;
    }
    const res = await fetch(`/api/deals/${dealId}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content, noteType }),
    });
    if (!res.ok) {
      toast.error("Failed to save note");
      return;
    }
    toast.success("Note added");
    editor?.commands.setContent("");
    onAdded?.();
  };

  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="text-sm font-semibold">Add note</div>
        <Select value={noteType} onValueChange={setNoteType}>
          <SelectTrigger className="w-40 bg-white/5 border-white/10 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {NOTE_TYPES.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                {type.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="mt-3 rounded-lg border border-white/10 bg-zinc-950/60 p-3">
        <EditorContent editor={editor} className="min-h-[120px] text-sm text-gray-200" />
      </div>
      <Button onClick={submit} className="mt-3 bg-indigo-500 hover:bg-indigo-600">
        Save note
      </Button>
    </div>
  );
}
