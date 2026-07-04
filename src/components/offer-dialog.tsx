"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useDeals, type OfferTerms } from "@/lib/deal-store";
import { useEffect, useState } from "react";

interface OfferDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "make" | "counter";
  counterMessageId?: string;
  initialTerms?: OfferTerms;
}

function stripId(terms: OfferTerms): Omit<OfferTerms, "id"> {
  const { id: _, ...rest } = terms;
  return rest;
}

export function OfferDialog({
  open,
  onOpenChange,
  mode,
  counterMessageId,
  initialTerms,
}: OfferDialogProps) {
  const { deal, dispatch } = useDeals();

  const defaultTerms = (): Omit<OfferTerms, "id"> => ({
    deliverables: deal.intake?.deliverables ?? "2 Reels, 3 Stories",
    compensation: 3000,
    currency: "USD",
    draftDue: new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10),
    publishDate: new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
    usageRights: "Organic social, 90 days",
    exclusivity: "None",
    revisions: 2,
    notes: "",
  });

  const [terms, setTerms] = useState<Omit<OfferTerms, "id">>(() =>
    initialTerms ? stripId(initialTerms) : defaultTerms()
  );

  useEffect(() => {
    if (open) {
      setTerms(initialTerms ? stripId(initialTerms) : defaultTerms());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, initialTerms]);

  const update = <K extends keyof Omit<OfferTerms, "id">>(
    key: K,
    value: Omit<OfferTerms, "id">[K]
  ) => setTerms((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    if (mode === "counter" && counterMessageId) {
      dispatch({ type: "COUNTER_OFFER", messageId: counterMessageId, terms });
    } else {
      dispatch({ type: "MAKE_OFFER", terms });
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {mode === "counter" ? "Send counter offer" : "Make an offer"}
          </DialogTitle>
          <DialogDescription>
            {mode === "counter"
              ? "Adjust the terms below. Changed fields will be highlighted for the creator."
              : "Propose formal deal terms to send in the thread."}
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="deliverables">Deliverables</Label>
            <Textarea
              id="deliverables"
              value={terms.deliverables}
              onChange={(e) => update("deliverables", e.target.value)}
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="compensation">Compensation</Label>
              <Input
                id="compensation"
                type="number"
                value={terms.compensation}
                onChange={(e) =>
                  update("compensation", parseInt(e.target.value) || 0)
                }
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="currency">Currency</Label>
              <Select
                value={terms.currency}
                onValueChange={(v) => v && update("currency", v)}
              >
                <SelectTrigger id="currency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD</SelectItem>
                  <SelectItem value="EUR">EUR</SelectItem>
                  <SelectItem value="GBP">GBP</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="draftDue">Draft due</Label>
              <Input
                id="draftDue"
                type="date"
                value={terms.draftDue}
                onChange={(e) => update("draftDue", e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="publishDate">Publish date</Label>
              <Input
                id="publishDate"
                type="date"
                value={terms.publishDate}
                onChange={(e) => update("publishDate", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="usageRights">Usage rights</Label>
            <Input
              id="usageRights"
              value={terms.usageRights}
              onChange={(e) => update("usageRights", e.target.value)}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="exclusivity">Exclusivity</Label>
            <Input
              id="exclusivity"
              value={terms.exclusivity}
              onChange={(e) => update("exclusivity", e.target.value)}
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="revisions">Revisions</Label>
            <Select
              value={String(terms.revisions)}
              onValueChange={(v) => v && update("revisions", parseInt(v))}
            >
              <SelectTrigger id="revisions">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[0, 1, 2, 3].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n} revision{n !== 1 ? "s" : ""}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={terms.notes}
              onChange={(e) => update("notes", e.target.value)}
              placeholder="Additional terms or context..."
              rows={2}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {mode === "counter" ? "Send counter" : "Send offer"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
