"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useDeals } from "@/lib/deal-store";
import { FileSignature, Send } from "lucide-react";
import { useState } from "react";
import { OfferDialog } from "./offer-dialog";

export function Composer() {
  const { deal, dispatch } = useDeals();
  const [body, setBody] = useState("");
  const [offerOpen, setOfferOpen] = useState(false);

  if (deal.step !== "conversation") return null;

  const canChat =
    deal.connectionPath === "async" ||
    (deal.connectionPath === "call" && deal.kickoffCall);

  if (!canChat) return null;

  const isTerminal = deal.status === "declined" || deal.status === "closed";

  const handleSend = () => {
    const trimmed = body.trim();
    if (!trimmed) return;
    dispatch({ type: "SEND_MESSAGE", body: trimmed });
    setBody("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (isTerminal) {
    return (
      <div className="border-t bg-muted/30 px-6 py-4 text-center text-sm text-muted-foreground">
        This deal is {deal.status}. No further messages can be sent.
      </div>
    );
  }

  if (deal.status === "accepted") {
    return null;
  }

  return (
    <>
      <div className="border-t bg-background px-4 py-4">
        <div className="flex items-end gap-2">
          <Textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message..."
            rows={1}
            className="min-h-[44px] max-h-32 resize-none"
          />
          <div className="flex shrink-0 flex-col gap-2">
            <Button size="icon" onClick={handleSend} disabled={!body.trim()}>
              <Send className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => setOfferOpen(true)}
              title="Make offer"
            >
              <FileSignature className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Enter to send · Shift+Enter for new line · Use the offer button for formal terms
        </p>
      </div>

      <OfferDialog open={offerOpen} onOpenChange={setOfferOpen} mode="make" />
    </>
  );
}
