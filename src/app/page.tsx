"use client";

import { AppShell } from "@/components/app-shell";
import { DealProvider } from "@/lib/deal-store";

export default function Home() {
  return (
    <DealProvider>
      <AppShell />
    </DealProvider>
  );
}
