"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { STAGES } from "@/lib/constants";

const shortcutList = [
  { keys: "N", label: "New deal" },
  { keys: "?", label: "Show shortcuts" },
  { keys: "1-7", label: "Jump to pipeline stage" },
];

function isTypingTarget(target: EventTarget | null) {
  if (!target || !(target instanceof HTMLElement)) return false;
  const tagName = target.tagName.toLowerCase();
  return ["input", "textarea", "select"].includes(tagName) || target.isContentEditable;
}

export function AuthWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (isTypingTarget(event.target)) return;
      if (event.key.toLowerCase() === "n") {
        event.preventDefault();
        router.push("/deals/new");
      }
      if (event.key === "?") {
        event.preventDefault();
        setOpen(true);
      }
      if (/^[1-7]$/.test(event.key) && pathname.startsWith("/pipeline")) {
        const index = Number(event.key) - 1;
        const stage = STAGES[index];
        const target = document.getElementById(`stage-${stage.slug}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start", inline: "start" });
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname, router]);

  return (
    <>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="bg-zinc-950 border-white/10 text-white">
          <DialogHeader>
            <DialogTitle>Keyboard Shortcuts</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {shortcutList.map((shortcut) => (
              <div key={shortcut.keys} className="flex items-center justify-between">
                <span className="text-sm text-gray-300">{shortcut.label}</span>
                <Badge variant="outline" className="border-white/20 text-white">
                  {shortcut.keys}
                </Badge>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
