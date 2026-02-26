"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Contact } from "@/lib/types";

export function ContactList({
  dealId,
  contacts,
  onChanged,
}: {
  dealId: string;
  contacts: Contact[];
  onChanged?: () => void;
}) {
  const [form, setForm] = useState({
    name: "",
    title: "",
    email: "",
    linkedinUrl: "",
  });

  const submit = async () => {
    if (!form.name) return;
    const res = await fetch(`/api/deals/${dealId}/contacts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      toast.error("Failed to add contact");
      return;
    }
    toast.success("Contact added");
    setForm({ name: "", title: "", email: "", linkedinUrl: "" });
    onChanged?.();
  };

  const remove = async (contactId: string) => {
    if (!window.confirm("Remove this contact?")) return;
    const res = await fetch(`/api/deals/${dealId}/contacts/${contactId}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to remove contact");
      return;
    }
    toast.success("Contact removed");
    onChanged?.();
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <Input
          placeholder="Name"
          value={form.name}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          placeholder="Title"
          value={form.title}
          onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          placeholder="Email"
          value={form.email}
          onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          placeholder="LinkedIn URL"
          value={form.linkedinUrl}
          onChange={(event) => setForm((prev) => ({ ...prev, linkedinUrl: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
      </div>
      <Button onClick={submit} className="bg-indigo-500 hover:bg-indigo-600">
        Add contact
      </Button>

      <div className="space-y-3">
        {contacts.map((contact) => (
          <div key={contact.id} className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">{contact.name}</div>
                <div className="text-xs text-gray-400">{contact.title}</div>
                <div className="text-xs text-gray-400">
                  {contact.email ? (
                    <a href={`mailto:${contact.email}`} className="text-indigo-300">
                      {contact.email}
                    </a>
                  ) : (
                    "—"
                  )}
                </div>
                {contact.linkedinUrl && (
                  <a
                    href={contact.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-indigo-300"
                  >
                    LinkedIn
                  </a>
                )}
              </div>
              <Button variant="ghost" size="sm" onClick={() => remove(contact.id)}>
                Remove
              </Button>
            </div>
          </div>
        ))}
        {contacts.length === 0 && (
          <div className="rounded-lg border border-dashed border-white/10 p-4 text-sm text-gray-400">
            No contacts yet.
          </div>
        )}
      </div>
    </div>
  );
}
