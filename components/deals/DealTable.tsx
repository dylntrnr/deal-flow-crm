"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowDownUp } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatDate, scoreTone } from "@/lib/utils";
import type { Deal } from "@/lib/types";

type DealTableProps = {
  deals: Deal[];
  primaryContacts: Record<string, string | null>;
};

type SortKey =
  | "name"
  | "sector"
  | "stage"
  | "score"
  | "raise"
  | "leadSource"
  | "lastActivity";

export function DealTable({ deals, primaryContacts }: DealTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("lastActivity");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const searchParams = useSearchParams();
  const search = searchParams.get("search")?.toLowerCase() ?? "";

  const filtered = useMemo(() => {
    return deals.filter((deal) => {
      if (!search) return true;
      const contact = primaryContacts[deal.id]?.toLowerCase() || "";
      return (
        deal.name.toLowerCase().includes(search) ||
        (deal.description?.toLowerCase().includes(search) ?? false) ||
        contact.includes(search)
      );
    });
  }, [deals, primaryContacts, search]);

  const sorted = useMemo(() => {
    const sortedDeals = [...filtered];
    sortedDeals.sort((a, b) => {
      const direction = sortDir === "asc" ? 1 : -1;
      const getValue = (deal: Deal) => {
        switch (sortKey) {
          case "name":
            return deal.name.toLowerCase();
          case "sector":
            return deal.sector || "";
          case "stage":
            return deal.stage;
          case "score":
            return deal.score ?? 0;
          case "raise":
            return deal.raiseAmount || "";
          case "leadSource":
            return deal.leadSource || "";
          case "lastActivity":
          default:
            return deal.lastActivity ? new Date(deal.lastActivity).getTime() : 0;
        }
      };
      const valueA = getValue(a);
      const valueB = getValue(b);
      if (valueA < valueB) return -1 * direction;
      if (valueA > valueB) return 1 * direction;
      return 0;
    });
    return sortedDeals;
  }, [filtered, sortDir, sortKey]);

  const pageSize = 25;
  const paged = sorted.slice((page - 1) * pageSize, page * pageSize);
  const totalPages = Math.ceil(sorted.length / pageSize);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/10 bg-white/5">
        <Table>
          <TableHeader>
            <TableRow>
              {[
                ["name", "Company"],
                ["sector", "Sector"],
                ["stage", "Stage"],
                ["score", "Score"],
                ["raise", "Raise"],
                ["leadSource", "Lead Source"],
                ["lastActivity", "Last Activity"],
              ].map(([key, label]) => (
                <TableHead key={key}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleSort(key as SortKey)}
                    className="gap-1 text-gray-300"
                  >
                    {label}
                    <ArrowDownUp className="h-3 w-3" />
                  </Button>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paged.map((deal) => (
              <TableRow key={deal.id} className="hover:bg-white/5">
                <TableCell>
                  <Link href={`/deals/${deal.id}`} className="font-medium text-white">
                    {deal.name}
                  </Link>
                  <div className="text-xs text-gray-400">
                    {primaryContacts[deal.id] || "No primary contact"}
                  </div>
                </TableCell>
                <TableCell className="text-gray-300">{deal.sector || "—"}</TableCell>
                <TableCell className="text-gray-300">{deal.stage}</TableCell>
                <TableCell>
                  <Badge className={scoreTone(deal.score ?? 0)}>{deal.score ?? 0}</Badge>
                </TableCell>
                <TableCell className="text-gray-300">
                  {deal.raiseAmount || "—"}
                </TableCell>
                <TableCell className="text-gray-300">{deal.leadSource || "—"}</TableCell>
                <TableCell className="text-gray-300">{formatDate(deal.lastActivity)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between text-sm text-gray-400">
        <div>
          Page {page} of {totalPages || 1}
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          >
            Previous
          </Button>
          <Button
            variant="ghost"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
