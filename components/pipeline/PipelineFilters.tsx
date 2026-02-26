"use client";

import { Dispatch, SetStateAction } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

type FilterState = {
  sector: string;
  leadSource: string;
  minScore: string;
  showArchived: boolean;
};

export function PipelineFilters({
  value,
  search,
  onSearchChange,
  onChange,
}: {
  value: FilterState;
  search: string;
  onSearchChange: (value: string) => void;
  onChange: Dispatch<SetStateAction<FilterState>>;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-1 flex-col gap-3 md:flex-row">
        <Input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search company or contact"
          className="bg-white/5 border-white/10 text-white"
        />
        <Select value={value.sector} onValueChange={(sector) => onChange((prev) => ({ ...prev, sector }))}>
          <SelectTrigger className="bg-white/5 border-white/10 text-white">
            <SelectValue placeholder="Sector" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All sectors</SelectItem>
            <SelectItem value="healthtech">Healthtech</SelectItem>
            <SelectItem value="fintech">Fintech</SelectItem>
            <SelectItem value="saas">SaaS</SelectItem>
            <SelectItem value="ai/ml">AI/ML</SelectItem>
            <SelectItem value="medtech">Medtech</SelectItem>
            <SelectItem value="consumer">Consumer</SelectItem>
            <SelectItem value="hardware">Hardware</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
        <Select value={value.leadSource} onValueChange={(leadSource) => onChange((prev) => ({ ...prev, leadSource }))}>
          <SelectTrigger className="bg-white/5 border-white/10 text-white">
            <SelectValue placeholder="Lead source" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All sources</SelectItem>
            <SelectItem value="inbound">Inbound</SelectItem>
            <SelectItem value="intro">Intro</SelectItem>
            <SelectItem value="cold">Cold</SelectItem>
            <SelectItem value="network">Network</SelectItem>
          </SelectContent>
        </Select>
        <Select value={value.minScore} onValueChange={(minScore) => onChange((prev) => ({ ...prev, minScore }))}>
          <SelectTrigger className="bg-white/5 border-white/10 text-white">
            <SelectValue placeholder="Score threshold" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">Any score</SelectItem>
            <SelectItem value="40">40+</SelectItem>
            <SelectItem value="60">60+</SelectItem>
            <SelectItem value="80">80+</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex items-center gap-2 text-sm text-gray-300">
        <Switch
          checked={value.showArchived}
          onCheckedChange={(showArchived) => onChange((prev) => ({ ...prev, showArchived }))}
        />
        Show archived
      </div>
    </div>
  );
}
