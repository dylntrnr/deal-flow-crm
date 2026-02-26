"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { DealEmail } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function EmailList({
  dealId,
  emails,
  onChanged,
}: {
  dealId: string;
  emails: DealEmail[];
  onChanged?: () => void;
}) {
  const [form, setForm] = useState({
    subject: "",
    fromAddress: "",
    receivedAt: "",
    snippet: "",
    gmailThreadId: "",
  });

  const submit = async () => {
    if (!form.subject) return;
    const res = await fetch(`/api/deals/${dealId}/emails`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    if (!res.ok) {
      toast.error("Failed to link email");
      return;
    }
    toast.success("Email linked");
    setForm({ subject: "", fromAddress: "", receivedAt: "", snippet: "", gmailThreadId: "" });
    onChanged?.();
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <Input
          placeholder="Subject"
          value={form.subject}
          onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          placeholder="From address"
          value={form.fromAddress}
          onChange={(event) => setForm((prev) => ({ ...prev, fromAddress: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          placeholder="Received at (YYYY-MM-DD)"
          value={form.receivedAt}
          onChange={(event) => setForm((prev) => ({ ...prev, receivedAt: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          placeholder="Gmail thread ID"
          value={form.gmailThreadId}
          onChange={(event) => setForm((prev) => ({ ...prev, gmailThreadId: event.target.value }))}
          className="bg-white/5 border-white/10 text-white"
        />
      </div>
      <Input
        placeholder="Snippet"
        value={form.snippet}
        onChange={(event) => setForm((prev) => ({ ...prev, snippet: event.target.value }))}
        className="bg-white/5 border-white/10 text-white"
      />
      <Button onClick={submit} className="bg-indigo-500 hover:bg-indigo-600">
        Link email
      </Button>

      <div className="space-y-3">
        {emails.map((email) => (
          <div key={email.id} className="rounded-lg border border-white/10 bg-white/5 p-3">
            <div className="text-sm font-semibold">{email.subject}</div>
            <div className="text-xs text-gray-400">
              {email.fromAddress} • {formatDate(email.receivedAt)}
            </div>
            <div className="text-xs text-gray-300 mt-2">{email.snippet}</div>
            {email.gmailThreadId && (
              <a
                href={`https://mail.google.com/mail/u/0/#all/${email.gmailThreadId}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-indigo-300 mt-2 inline-block"
              >
                Open thread
              </a>
            )}
          </div>
        ))}
        {emails.length === 0 && (
          <div className="rounded-lg border border-dashed border-white/10 p-4 text-sm text-gray-400">
            No linked emails yet.
          </div>
        )}
      </div>
    </div>
  );
}
