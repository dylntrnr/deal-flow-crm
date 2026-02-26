"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { STAGES } from "@/lib/constants";
import type { Deal } from "@/lib/types";

type DealFormProps = {
  deal?: Deal;
  initialStage?: string;
  onSuccess?: () => void;
};

export function DealForm({ deal, initialStage, onSuccess }: DealFormProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    name: deal?.name || "",
    website: deal?.website || "",
    linkedinUrl: deal?.linkedinUrl || "",
    sector: deal?.sector || "",
    stage: deal?.stage || initialStage || "Inbound",
    description: deal?.description || "",
    arrEst: deal?.arrEst || "",
    raiseAmount: deal?.raiseAmount || "",
    raiseType: deal?.raiseType || "",
    teamSizeEst: deal?.teamSizeEst?.toString() || "",
    foundedYear: deal?.foundedYear?.toString() || "",
    hqCity: deal?.hqCity || "",
    hqState: deal?.hqState || "",
    leadSource: deal?.leadSource || "",
    decision: deal?.decision || "",
    score: deal?.score?.toString() || "",
    primaryContactName: "",
    primaryContactTitle: "",
    primaryContactEmail: "",
    primaryContactLinkedIn: "",
  });
  const [loading, setLoading] = useState(false);

  const update = (key: string, value: string) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    const payload = {
      name: form.name,
      website: form.website || null,
      linkedinUrl: form.linkedinUrl || null,
      sector: form.sector || null,
      stage: form.stage,
      description: form.description || null,
      arrEst: form.arrEst || null,
      raiseAmount: form.raiseAmount || null,
      raiseType: form.raiseType || null,
      teamSizeEst: form.teamSizeEst ? Number(form.teamSizeEst) : null,
      foundedYear: form.foundedYear ? Number(form.foundedYear) : null,
      hqCity: form.hqCity || null,
      hqState: form.hqState || null,
      leadSource: form.leadSource || null,
      decision: form.decision || null,
      score: form.score ? Number(form.score) : null,
      primaryContact: form.primaryContactName
        ? {
            name: form.primaryContactName,
            title: form.primaryContactTitle || null,
            email: form.primaryContactEmail || null,
            linkedinUrl: form.primaryContactLinkedIn || null,
          }
        : null,
    };

    const endpoint = deal ? `/api/deals/${deal.id}` : "/api/deals";
    const res = await fetch(endpoint, {
      method: deal ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!res.ok) {
      toast.error("Failed to create deal");
      return;
    }

    const data = await res.json();
    toast.success(deal ? "Deal updated" : "Deal created");
    router.refresh();
    if (onSuccess) {
      onSuccess();
    } else if (!deal) {
      router.push(`/deals/${data.deal.id}`);
    }
  };

  return (
    <form onSubmit={onSubmit} className="mt-6 space-y-4">
      <Input
        value={form.name}
        onChange={(event) => update("name", event.target.value)}
        placeholder="Company name"
        required
        className="bg-white/5 border-white/10 text-white"
      />
      <div className="grid gap-3 md:grid-cols-2">
        <Input
          value={form.website}
          onChange={(event) => update("website", event.target.value)}
          placeholder="Website"
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          value={form.linkedinUrl}
          onChange={(event) => update("linkedinUrl", event.target.value)}
          placeholder="LinkedIn URL"
          className="bg-white/5 border-white/10 text-white"
        />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Input
          value={form.sector}
          onChange={(event) => update("sector", event.target.value)}
          placeholder="Sector (healthtech, fintech, saas)"
          className="bg-white/5 border-white/10 text-white"
        />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Select value={form.stage} onValueChange={(value) => update("stage", value)}>
          <SelectTrigger className="bg-white/5 border-white/10 text-white">
            <SelectValue placeholder="Stage" />
          </SelectTrigger>
          <SelectContent>
            {STAGES.map((stage) => (
              <SelectItem key={stage.value} value={stage.value}>
                {stage.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Input
          value={form.raiseAmount}
          onChange={(event) => update("raiseAmount", event.target.value)}
          placeholder="Raise amount"
          className="bg-white/5 border-white/10 text-white"
        />
      </div>
      <Textarea
        value={form.description}
        onChange={(event) => update("description", event.target.value)}
        placeholder="Description / elevator pitch"
        className="bg-white/5 border-white/10 text-white"
      />
      <div className="grid gap-3 md:grid-cols-3">
        <Input
          value={form.raiseType}
          onChange={(event) => update("raiseType", event.target.value)}
          placeholder="Raise type"
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          value={form.arrEst}
          onChange={(event) => update("arrEst", event.target.value)}
          placeholder="ARR estimate"
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          value={form.teamSizeEst}
          onChange={(event) => update("teamSizeEst", event.target.value)}
          placeholder="Team size"
          className="bg-white/5 border-white/10 text-white"
        />
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        <Input
          value={form.leadSource}
          onChange={(event) => update("leadSource", event.target.value)}
          placeholder="Lead source"
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          value={form.decision}
          onChange={(event) => update("decision", event.target.value)}
          placeholder="Decision"
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          value={form.score}
          onChange={(event) => update("score", event.target.value)}
          placeholder="Score"
          className="bg-white/5 border-white/10 text-white"
        />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <Input
          value={form.foundedYear}
          onChange={(event) => update("foundedYear", event.target.value)}
          placeholder="Founded year"
          className="bg-white/5 border-white/10 text-white"
        />
        <Input
          value={form.hqCity}
          onChange={(event) => update("hqCity", event.target.value)}
          placeholder="HQ city"
          className="bg-white/5 border-white/10 text-white"
        />
      </div>
      <Input
        value={form.hqState}
        onChange={(event) => update("hqState", event.target.value)}
        placeholder="HQ state"
        className="bg-white/5 border-white/10 text-white"
      />

      <div className="rounded-xl border border-white/10 bg-white/5 p-4">
        <div className="text-sm font-semibold">Primary contact</div>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          <Input
            value={form.primaryContactName}
            onChange={(event) => update("primaryContactName", event.target.value)}
            placeholder="Name"
            className="bg-white/5 border-white/10 text-white"
          />
          <Input
            value={form.primaryContactTitle}
            onChange={(event) => update("primaryContactTitle", event.target.value)}
            placeholder="Title"
            className="bg-white/5 border-white/10 text-white"
          />
          <Input
            value={form.primaryContactEmail}
            onChange={(event) => update("primaryContactEmail", event.target.value)}
            placeholder="Email"
            className="bg-white/5 border-white/10 text-white"
          />
          <Input
            value={form.primaryContactLinkedIn}
            onChange={(event) => update("primaryContactLinkedIn", event.target.value)}
            placeholder="LinkedIn"
            className="bg-white/5 border-white/10 text-white"
          />
        </div>
      </div>

      <Button type="submit" className="w-full bg-indigo-500 hover:bg-indigo-600" disabled={loading}>
        {loading ? "Saving..." : "Create deal"}
      </Button>
    </form>
  );
}
