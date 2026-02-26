"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Diamond, LayoutGrid, Settings, Table } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/pipeline", label: "Pipeline", icon: LayoutGrid },
  { href: "/deals", label: "All Deals", icon: Table },
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-64 flex-col gap-6 border-r border-white/10 bg-white/5 backdrop-blur-sm px-4 py-6">
      <Link
        href="/pipeline"
        className="flex items-center gap-3 text-lg font-semibold text-white"
      >
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
          <Diamond className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <div>Deal Flow</div>
          <div className="text-xs text-gray-400">Doxy.me Ventures</div>
        </div>
      </Link>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
                isActive
                  ? "bg-white/10 text-white"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
