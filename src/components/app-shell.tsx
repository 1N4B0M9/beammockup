"use client";

import { IntakeFormStep } from "@/components/intake-form-step";
import { ChatHeader } from "@/components/chat-header";
import { ChatThread } from "@/components/chat-thread";
import { Composer } from "@/components/composer";
import { DealSummary } from "@/components/deal-summary";
import { useDeals } from "@/lib/deal-store";
import { useEffect, useState } from "react";

export function AppShell() {
  const { deal } = useDeals();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-screen items-center justify-center bg-background text-sm text-muted-foreground">
        Loading…
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-background">
      <header className="flex shrink-0 items-center justify-between border-b px-6 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            B
          </div>
          <div>
            <p className="text-sm font-semibold leading-none">Beam</p>
            <p className="text-xs text-muted-foreground">Brand deal flow</p>
          </div>
        </div>
        {deal.step !== "intake" && (
          <p className="text-xs text-muted-foreground">
            {deal.brand.company} → {deal.creator.name}
          </p>
        )}
      </header>

      {deal.step === "intake" ? (
        <div className="min-h-0 flex-1 overflow-y-auto">
          <IntakeFormStep />
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <main className="flex min-h-0 min-w-0 flex-1 flex-col">
            <ChatHeader />
            <ChatThread />
            <Composer />
          </main>

          <aside className="hidden w-72 shrink-0 border-l xl:block xl:w-80">
            <DealSummary />
          </aside>
        </div>
      )}
    </div>
  );
}
