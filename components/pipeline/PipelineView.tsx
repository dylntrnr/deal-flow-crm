"use client";

import { useState } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { KanbanBoard } from "@/components/pipeline/KanbanBoard";
import { PipelineFilters } from "@/components/pipeline/PipelineFilters";
import type { Deal } from "@/lib/types";

type PipelineViewProps = {
  deals: Deal[];
  primaryContacts: Record<string, string | null>;
};

export function PipelineView({ deals, primaryContacts }: PipelineViewProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [filters, setFilters] = useState({
    sector: "",
    leadSource: "",
    minScore: "",
    showArchived: false,
  });
  const search = searchParams.get("search") ?? "";
  const updateSearch = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set("search", value);
    } else {
      params.delete("search");
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname);
  };

  const filtered = deals.filter((deal) => {
    if (!filters.showArchived && deal.archived) return false;
    if (filters.sector && deal.sector !== filters.sector) return false;
    if (filters.leadSource && deal.leadSource !== filters.leadSource) return false;
    if (filters.minScore && (deal.score ?? 0) < Number(filters.minScore)) return false;
    if (search) {
      const term = search.toLowerCase();
      const contact = primaryContacts[deal.id]?.toLowerCase() || "";
      if (
        !deal.name.toLowerCase().includes(term) &&
        !(deal.description?.toLowerCase().includes(term) ?? false) &&
        !contact.includes(term)
      ) {
        return false;
      }
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <PipelineFilters value={filters} onChange={setFilters} search={search} onSearchChange={updateSearch} />
      <KanbanBoard deals={filtered} primaryContacts={primaryContacts} />
    </div>
  );
}
