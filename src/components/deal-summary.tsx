import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useDeals } from "@/lib/deal-store";
import {
  formatCurrency,
  formatDate,
  getCurrentTerms,
  OFFER_FIELD_LABELS,
} from "@/lib/offer-utils";
import { CheckCircle2, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

export function DealSummary() {
  const { deal } = useDeals();
  const terms = deal.agreedTerms ?? getCurrentTerms(deal);
  const isLocked = !!deal.agreedTerms;

  return (
    <div className="flex h-full flex-col bg-muted/20">
      <div className="border-b px-4 py-4">
        <h3 className="text-sm font-semibold">Deal summary</h3>
        <p className="text-xs text-muted-foreground">Your campaign overview</p>
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-4 p-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Creator
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-3 pt-0">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/10 text-xs font-semibold text-primary">
                  {deal.creator.avatar}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{deal.creator.name}</p>
                <p className="text-xs text-muted-foreground">
                  {deal.creator.handle}
                </p>
                <p className="text-xs text-muted-foreground">
                  {deal.creator.bio}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Your campaign
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 pt-0 text-sm">
              <p className="font-medium">{deal.campaignTitle}</p>
              <p className="text-xs text-muted-foreground">{deal.brand.company}</p>
              {deal.connectionPath && (
                <span className="inline-block rounded-full bg-muted px-2 py-0.5 text-xs capitalize">
                  {deal.connectionPath === "call" ? "Call scheduled" : "Async chat"}
                </span>
              )}
            </CardContent>
          </Card>

          {terms && (
            <Card className={isLocked ? "border-emerald-200 bg-emerald-50/20" : ""}>
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {isLocked ? "Agreed terms" : "Current terms"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 pt-0">
                <div className="rounded-lg bg-background/80 px-3 py-2 text-center">
                  <p className="text-xs text-muted-foreground">Compensation</p>
                  <p className="text-xl font-bold">
                    {formatCurrency(terms.compensation, terms.currency)}
                  </p>
                </div>
                {(
                  [
                    "deliverables",
                    "draftDue",
                    "publishDate",
                    "usageRights",
                    "exclusivity",
                    "revisions",
                  ] as const
                ).map((field) => (
                  <div key={field}>
                    <p className="text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
                      {OFFER_FIELD_LABELS[field]}
                    </p>
                    <p className="text-xs">
                      {field === "draftDue" || field === "publishDate"
                        ? formatDate(terms[field])
                        : field === "revisions"
                          ? `${terms.revisions} revision${terms.revisions !== 1 ? "s" : ""}`
                          : terms[field]}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {deal.kickoffCall && (
            <Card className="border-violet-200">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Scheduled call
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-0 text-sm">
                <p className="font-medium">
                  {formatDate(deal.kickoffCall.scheduledAt)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {deal.kickoffCall.duration}
                </p>
              </CardContent>
            </Card>
          )}

          <Separator />

          <div>
            <h4 className="mb-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Timeline
            </h4>
            <div className="space-y-3">
              {deal.timeline.map((event, i) => (
                <div key={event.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    {event.completed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Circle className="h-4 w-4 text-muted-foreground/40" />
                    )}
                    {i < deal.timeline.length - 1 && (
                      <div
                        className={cn(
                          "my-1 w-px flex-1",
                          event.completed ? "bg-emerald-200" : "bg-border"
                        )}
                        style={{ minHeight: 16 }}
                      />
                    )}
                  </div>
                  <div className="pb-1">
                    <p
                      className={cn(
                        "text-xs font-medium",
                        !event.completed && "text-muted-foreground"
                      )}
                    >
                      {event.label}
                    </p>
                    {event.timestamp && (
                      <p className="text-[10px] text-muted-foreground">
                        {formatDate(event.timestamp)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
