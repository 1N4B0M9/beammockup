"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { MessageBubble } from "@/components/message-bubble";
import { SystemMessage } from "@/components/system-message";
import { IntakeCard } from "@/components/intake-card";
import { OfferCard } from "@/components/offer-card";
import { PathChoiceCard } from "@/components/path-choice-card";
import { CallScheduler } from "@/components/call-scheduler";
import { useDeals } from "@/lib/deal-store";
import { useEffect, useRef } from "react";

export function ChatThread() {
  const { deal } = useDeals();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [deal.messages.length, deal.step, deal.status]);

  return (
    <ScrollArea className="min-h-0 flex-1">
      <div className="space-y-3 px-6 py-4">
        {deal.messages.map((message) => {
          switch (message.kind) {
            case "text":
              return <MessageBubble key={message.id} message={message} />;
            case "system":
              return <SystemMessage key={message.id} message={message} />;
            case "intake":
              return (
                <IntakeCard
                  key={message.id}
                  intake={message.intake}
                  brandName={deal.brand.name}
                />
              );
            case "offer":
              return <OfferCard key={message.id} message={message} />;
          }
        })}

        {deal.step === "path_choice" && <PathChoiceCard />}

        {deal.step === "conversation" &&
          deal.connectionPath === "call" &&
          !deal.kickoffCall && <CallScheduler deal={deal} />}

        {deal.kickoffCall && <CallScheduler deal={deal} />}

        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  );
}
