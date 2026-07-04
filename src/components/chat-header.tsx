"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/status-badge";
import { useDeals } from "@/lib/deal-store";

export function ChatHeader() {
  const { deal } = useDeals();

  return (
    <div className="flex items-center justify-between border-b bg-background px-6 py-4">
      <div className="flex items-center gap-3">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-primary/10 text-sm font-semibold text-primary">
            {deal.creator.avatar}
          </AvatarFallback>
        </Avatar>
        <div>
          <h2 className="text-sm font-semibold">{deal.campaignTitle}</h2>
          <p className="text-xs text-muted-foreground">
            {deal.creator.name} · {deal.creator.handle} ·{" "}
            {deal.creator.platforms.join(", ")}
          </p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <StatusBadge status={deal.status} />
        <p className="text-xs text-muted-foreground">
          {deal.brand.company} · You
        </p>
      </div>
    </div>
  );
}
