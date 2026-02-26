import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { AuthWrapper } from "@/components/layout/AuthWrapper";
import { Suspense } from "react";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthWrapper>
      <div className="flex min-h-screen bg-zinc-950 text-white">
        <Sidebar />
        <div className="flex flex-1 flex-col">
          <Suspense fallback={<div className="h-16 border-b border-white/10 bg-zinc-950/80" />}>
            <TopBar />
          </Suspense>
          <main className="flex-1 px-4 pb-12 pt-6 md:px-6">{children}</main>
        </div>
      </div>
    </AuthWrapper>
  );
}
