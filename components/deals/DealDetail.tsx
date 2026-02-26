"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { formatDate, scoreTone } from "@/lib/utils";
import { STAGES } from "@/lib/constants";
import type { Contact, Deal, DealDocument, DealEmail, DealNote } from "@/lib/types";
import { NoteEditor } from "@/components/deals/NoteEditor";
import { NoteList } from "@/components/deals/NoteList";
import { ContactList } from "@/components/deals/ContactList";
import { DocumentList } from "@/components/deals/DocumentList";
import { DDChecklist } from "@/components/deals/DDChecklist";
import { EmailList } from "@/components/deals/EmailList";
import { DealForm } from "@/components/deals/DealForm";

type DetailPayload = {
  deal: Deal;
  contacts: Contact[];
  notes: DealNote[];
  documents: DealDocument[];
  emails: DealEmail[];
};

export function DealDetail({ initial }: { initial: DetailPayload }) {
  const router = useRouter();
  const [detail, setDetail] = useState<DetailPayload>(initial);
  const [saving, setSaving] = useState(false);

  const refresh = async () => {
    const res = await fetch(`/api/deals/${detail.deal.id}`);
    if (!res.ok) return;
    const data = await res.json();
    setDetail(data);
    router.refresh();
  };

  const saveDeal = async (fields: Partial<Deal>) => {
    setSaving(true);
    const res = await fetch(`/api/deals/${detail.deal.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    setSaving(false);
    if (!res.ok) {
      toast.error("Failed to update deal");
      return;
    }
    const data = await res.json();
    setDetail((prev) => ({ ...prev, deal: data.deal }));
    toast.success("Deal updated");
  };

  const archive = async () => {
    if (!window.confirm("Archive this deal?")) return;
    const res = await fetch(`/api/deals/${detail.deal.id}`, { method: "DELETE" });
    if (!res.ok) {
      toast.error("Failed to archive deal");
      return;
    }
    toast.success("Deal archived");
    router.push("/pipeline");
  };

  const scoreValue = detail.deal.score ?? 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
        <Input
          value={detail.deal.name}
          onChange={(event) =>
            setDetail((prev) => ({ ...prev, deal: { ...prev.deal, name: event.target.value } }))
          }
          onBlur={() => saveDeal({ name: detail.deal.name })}
          className="bg-white/5 border-white/10 text-white text-lg font-semibold"
        />
        <div className="space-y-3 text-sm text-gray-300">
          <Select value={detail.deal.stage} onValueChange={(value) => saveDeal({ stage: value })}>
            <SelectTrigger className="bg-white/5 border-white/10 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {STAGES.map((stage) => (
                <SelectItem key={stage.value} value={stage.value}>
                  {stage.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div>
            <div className="text-xs text-gray-400">Score</div>
            <Slider
              value={[scoreValue]}
              onValueChange={(values) =>
                setDetail((prev) => ({ ...prev, deal: { ...prev.deal, score: values[0] } }))
              }
              onValueCommit={(values) => saveDeal({ score: values[0] })}
              max={100}
              step={1}
              className="mt-2"
            />
            <Badge className={scoreTone(scoreValue)}>{scoreValue}</Badge>
          </div>

          <div className="space-y-1 text-xs text-gray-400">
            <div>Sector: {detail.deal.sector || "—"}</div>
            <div>
              Website:{" "}
              {detail.deal.website ? (
                <a
                  href={detail.deal.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-indigo-300"
                >
                  {detail.deal.website}
                </a>
              ) : (
                "—"
              )}
            </div>
            <div>Founded: {detail.deal.foundedYear || "—"}</div>
            <div>HQ: {detail.deal.hqCity || "—"} {detail.deal.hqState || ""}</div>
            <div>Team size: {detail.deal.teamSizeEst || "—"}</div>
            <div>ARR: {detail.deal.arrEst || "—"}</div>
            <div>Raise: {detail.deal.raiseAmount || "—"} {detail.deal.raiseType || ""}</div>
            <div>Lead source: {detail.deal.leadSource || "—"}</div>
            <div>Created: {formatDate(detail.deal.createdAt)}</div>
            <div>Last activity: {formatDate(detail.deal.lastActivity)}</div>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" className="border-white/20 text-white">
                Edit all details
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-zinc-950 border-white/10 text-white overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Edit deal</SheetTitle>
              </SheetHeader>
              <DealForm deal={detail.deal} onSuccess={refresh} />
            </SheetContent>
          </Sheet>

          <Button variant="destructive" onClick={archive} disabled={saving}>
            Archive deal
          </Button>
        </div>
      </aside>

      <section className="space-y-4">
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="bg-white/5 border border-white/10">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="notes">Notes & Timeline</TabsTrigger>
            <TabsTrigger value="emails">Emails</TabsTrigger>
            <TabsTrigger value="dd">DD Checklist</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm font-semibold mb-2">Description</div>
              <Textarea
                value={detail.deal.description || ""}
                onChange={(event) =>
                  setDetail((prev) => ({
                    ...prev,
                    deal: { ...prev.deal, description: event.target.value },
                  }))
                }
                onBlur={() => saveDeal({ description: detail.deal.description })}
                className="bg-white/5 border-white/10 text-white"
              />
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm font-semibold mb-2">Contacts</div>
              <ContactList dealId={detail.deal.id} contacts={detail.contacts} onChanged={refresh} />
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="text-sm font-semibold mb-2">Documents</div>
              <DocumentList dealId={detail.deal.id} documents={detail.documents} onChanged={refresh} />
            </div>
          </TabsContent>

          <TabsContent value="notes" className="space-y-4">
            <NoteEditor dealId={detail.deal.id} onAdded={refresh} />
            <NoteList dealId={detail.deal.id} notes={detail.notes} onChanged={refresh} />
          </TabsContent>

          <TabsContent value="emails" className="space-y-4">
            <EmailList dealId={detail.deal.id} emails={detail.emails} onChanged={refresh} />
          </TabsContent>

          <TabsContent value="dd" className="space-y-4">
            <DDChecklist dealId={detail.deal.id} checklist={detail.deal.ddChecklist || {}} onChanged={refresh} />
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
}
