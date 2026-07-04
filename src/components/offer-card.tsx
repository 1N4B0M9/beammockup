"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDeals } from "@/lib/deal-store";
import {
  findTermsById,
  formatCurrency,
  formatDate,
  getOfferDiff,
  OFFER_FIELD_LABELS,
  type OfferFieldKey,
} from "@/lib/offer-utils";
import type { OfferMessage } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ArrowRightLeft, Check, FileSignature, X } from "lucide-react";
import { useState } from "react";
import { OfferDialog } from "./offer-dialog";

interface OfferCardProps {
  message: OfferMessage;
}

function TermRow({
  field,
  value,
  currency,
  changed,
  isCounter,
}: {
  field: OfferFieldKey;
  value: string | number;
  currency: string;
  changed: boolean;
  isCounter: boolean;
}) {
  const display =
    field === "compensation"
      ? formatCurrency(value as number, currency)
      : field === "draftDue" || field === "publishDate"
        ? formatDate(value as string)
        : String(value);

  return (
    <div
      className={cn(
        "rounded-md px-3 py-2",
        changed && isCounter && "bg-amber-50 ring-1 ring-amber-200"
      )}
    >
      <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
        {OFFER_FIELD_LABELS[field]}
        {changed && isCounter && (
          <span className="ml-1.5 normal-case text-amber-600">changed</span>
        )}
      </p>
      <p className="mt-0.5 text-sm font-medium">{display}</p>
    </div>
  );
}

export function OfferCard({ message }: OfferCardProps) {
  const { deal, dispatch } = useDeals();
  const [counterOpen, setCounterOpen] = useState(false);

  const isBrand = message.direction === "brand";
  const previousTerms = findTermsById(deal.messages, message.previousTermsId);
  const changedFields = getOfferDiff(message.terms, previousTerms);
  const isCounter = !!message.previousTermsId;

  const isActionable =
    !isBrand &&
    message.offerStatus === "proposed" &&
    deal.status !== "declined" &&
    deal.status !== "closed" &&
    deal.status !== "accepted";

  const statusLabel = {
    proposed: isBrand ? "Your offer" : "Incoming offer",
    countered: "Superseded",
    accepted: "Accepted",
    declined: "Declined",
  }[message.offerStatus];

  const statusColor = {
    proposed: isBrand
      ? "bg-violet-50 text-violet-700 border-violet-200"
      : "bg-emerald-50 text-emerald-700 border-emerald-200",
    countered: "bg-zinc-100 text-zinc-500 border-zinc-200",
    accepted: "bg-emerald-50 text-emerald-700 border-emerald-200",
    declined: "bg-red-50 text-red-600 border-red-200",
  }[message.offerStatus];

  const fields: OfferFieldKey[] = [
    "deliverables",
    "compensation",
    "draftDue",
    "publishDate",
    "usageRights",
    "exclusivity",
    "revisions",
  ];

  if (message.terms.notes) fields.push("notes");

  return (
    <>
      <div
        className={cn(
          "mx-auto w-full max-w-lg py-2",
          isBrand ? "pl-8" : "pr-8"
        )}
      >
        <Card
          className={cn(
            "shadow-sm",
            message.offerStatus === "accepted" && "border-emerald-200 bg-emerald-50/20",
            message.offerStatus === "declined" && "opacity-60",
            isActionable && "ring-2 ring-emerald-200"
          )}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100">
                  {isCounter ? (
                    <ArrowRightLeft className="h-4 w-4 text-violet-600" />
                  ) : (
                    <FileSignature className="h-4 w-4 text-violet-600" />
                  )}
                </div>
                <div>
                  <CardTitle className="text-sm font-semibold">
                    {isCounter ? "Counter offer" : "Offer"}
                  </CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {isBrand ? "Sent by you" : `From ${deal.creator.name}`}
                  </p>
                </div>
              </div>
              <Badge variant="outline" className={cn("text-xs", statusColor)}>
                {statusLabel}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-1 pt-0">
            <div className="mb-3 rounded-lg bg-muted/50 px-4 py-3 text-center">
              <p className="text-xs text-muted-foreground">Total compensation</p>
              <p className="text-2xl font-bold tracking-tight">
                {formatCurrency(
                  message.terms.compensation,
                  message.terms.currency
                )}
              </p>
            </div>
            <div className="grid gap-1">
              {fields.map((field) => (
                <TermRow
                  key={field}
                  field={field}
                  currency={message.terms.currency}
                  value={
                    field === "compensation"
                      ? message.terms.compensation
                      : message.terms[field]
                  }
                  changed={changedFields.includes(field)}
                  isCounter={isCounter}
                />
              ))}
            </div>
          </CardContent>
          {isActionable && (
            <CardFooter className="flex gap-2 border-t bg-muted/20 pt-4">
              <Button
                size="sm"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                onClick={() =>
                  dispatch({ type: "ACCEPT_OFFER", messageId: message.id })
                }
              >
                <Check className="mr-1.5 h-3.5 w-3.5" />
                Accept
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="flex-1"
                onClick={() => setCounterOpen(true)}
              >
                <ArrowRightLeft className="mr-1.5 h-3.5 w-3.5" />
                Counter
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-destructive hover:text-destructive"
                onClick={() =>
                  dispatch({ type: "DECLINE_OFFER", messageId: message.id })
                }
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>

      {counterOpen && (
        <OfferDialog
          open={counterOpen}
          onOpenChange={setCounterOpen}
          mode="counter"
          counterMessageId={message.id}
          initialTerms={message.terms}
        />
      )}
    </>
  );
}
