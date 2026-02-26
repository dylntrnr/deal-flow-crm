"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { DealDocument } from "@/lib/types";

export function DocumentList({
  dealId,
  documents,
  onChanged,
}: {
  dealId: string;
  documents: DealDocument[];
  onChanged?: () => void;
}) {
  const [form, setForm] = useState({ title: "", url: "", docType: "" });

  const submit = async () => {
    if (!form.title) return;
    const res = await fetch(`/api/deals/${dealId}/documents`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      toast.error("Failed to add document");
      return;
    }
    toast.success("Document added");
    setForm({ title: "", url: "", docType: "" });
    onChanged?.();
  };

  const remove = async (docId: string) => {
    if (!window.confirm("Remove this document?")) return;
    const res = await fetch(`/api/deals/${dealId}/documents/${docId}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to remove document");
      return;
    }
    toast.success("Document removed");
    onChanged?.();
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-3">
        <Input
          placeholder="Title"
          value={form.title}
          onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          placeholder="URL"
          value={form.url}
          onChange={(event) => setForm((prev) => ({ ...prev, url: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          placeholder="Doc type"
          value={form.docType}
          onChange={(event) => setForm((prev) => ({ ...prev, docType: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
      </div>
      <Button onClick={submit} className="bg-indigo-500 hover:bg-indigo-600">
        Add document
      </Button>
      <div className="space-y-3">
        {documents.map((doc) => (
          <div key={doc.id} className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{doc.title}</div>
                <div className="text-xs text-gray-400">{doc.docType || "—"}</div>
              </div>
              <div className="flex items-center gap-2">
                {doc.url && (
                  <a href={doc.url} target="_blank" rel="noreferrer" className="text-xs text-indigo-300">
                    Open
                  </a>
                )}
                <Button variant="ghost" size="sm" onClick={() => remove(doc.id)}>
                  Remove
                </Button>
              </div>
            </div>
          </div>
        ))}
        {documents.length === 0 && (
          <div className="rounded-lg border border-dashed border-white/10 p-4 text-sm text-gray-400">
            No documents yet.
          </div>
        )}
      </div>
    </div>
  );
}
