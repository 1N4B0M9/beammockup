"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDeals } from "@/lib/deal-store";
import { MessageSquare, Video } from "lucide-react";

export function PathChoiceCard() {
  const { dispatch } = useDeals();

  return (
    <div className="mx-auto w-full max-w-md py-4">
      <Card className="border-violet-100 shadow-sm">
        <CardHeader className="pb-3 text-center">
          <CardTitle className="text-base">How would you like to connect?</CardTitle>
          <p className="text-sm text-muted-foreground">
            Your intake has been sent. Choose your next step.
          </p>
        </CardHeader>
        <CardContent className="grid gap-3 pt-0">
          <Button
            variant="outline"
            className="h-auto flex-col items-start gap-1 px-4 py-4 text-left"
            onClick={() => dispatch({ type: "CHOOSE_PATH", path: "call" })}
          >
            <div className="flex items-center gap-2">
              <Video className="h-4 w-4 text-violet-600" />
              <span className="font-semibold">Schedule a call</span>
            </div>
            <span className="text-xs font-normal text-muted-foreground">
              Book a time slot to discuss the campaign live with the creator
            </span>
          </Button>
          <Button
            variant="outline"
            className="h-auto flex-col items-start gap-1 px-4 py-4 text-left"
            onClick={() => dispatch({ type: "CHOOSE_PATH", path: "async" })}
          >
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-violet-600" />
              <span className="font-semibold">Keep chatting asynchronously</span>
            </div>
            <span className="text-xs font-normal text-muted-foreground">
              Negotiate on your own schedule — messages, offers, and counters in the thread
            </span>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
