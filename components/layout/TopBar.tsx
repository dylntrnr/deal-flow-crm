"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Plus, Search } from "lucide-react";
import { useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function TopBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const search = useMemo(() => searchParams.get("search") ?? "", [searchParams]);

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

  return (
    <header className="sticky top-0 z-30 flex flex-col gap-3 border-b border-white/10 bg-zinc-950/80 px-4 py-4 backdrop-blur-sm md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-3">
        <div className="hidden md:block text-sm text-gray-400">
          Welcome back, Dylan
        </div>
      </div>
      <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:items-center">
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <Input
            value={search}
            onChange={(event) => updateSearch(event.target.value)}
            placeholder="Search deals or contacts"
            className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-gray-500"
          />
        </div>
        <Button asChild className="bg-indigo-500 hover:bg-indigo-600">
          <Link href="/deals/new" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            New Deal
          </Link>
        </Button>
      </div>
    </header>
  );
}
