"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { LogOut, Globe } from "lucide-react";

export default function AdminHeader() {
  const router = useRouter();

  async function handleSignOut() {
    await fetch("/api/auth/signout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-secondary">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
            <Globe className="h-4 w-4 text-primary" />
          </div>
          <span className="text-[15px] font-bold text-white tracking-wide">
            Intake Admin
          </span>
        </div>
        <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-white/60 active:text-white active:bg-white/10">
          <LogOut className="mr-1.5 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </header>
  );
}
