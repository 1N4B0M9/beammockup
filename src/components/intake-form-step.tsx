"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDeals } from "@/lib/deal-store";
import { exampleIntake } from "@/lib/mock-data";
import type { IntakeForm } from "@/lib/types";
import { FileText, Send } from "lucide-react";
import { useState } from "react";

export function IntakeFormStep() {
  const { deal, dispatch } = useDeals();
  const [campaignTitle, setCampaignTitle] = useState(deal.campaignTitle);
  const [form, setForm] = useState<IntakeForm>(exampleIntake);

  const update = <K extends keyof IntakeForm>(key: K, value: IntakeForm[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = () => {
    dispatch({
      type: "SUBMIT_INTAKE",
      intake: form,
      campaignTitle,
    });
  };

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8">
      <div className="mb-6 text-center">
        <p className="text-sm text-muted-foreground">New deal with</p>
        <h2 className="text-xl font-semibold">{deal.creator.name}</h2>
        <p className="text-sm text-muted-foreground">{deal.creator.bio}</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100">
              <FileText className="h-4 w-4 text-indigo-600" />
            </div>
            <div>
              <CardTitle className="text-base">Campaign intake form</CardTitle>
              <p className="text-sm text-muted-foreground">
                Tell {deal.creator.name.split(" ")[0]} about your campaign
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="campaign-title">Campaign name</Label>
            <Input
              id="campaign-title"
              value={campaignTitle}
              onChange={(e) => setCampaignTitle(e.target.value)}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="campaign-goal">Campaign goal</Label>
            <Textarea
              id="campaign-goal"
              value={form.campaignGoal}
              onChange={(e) => update("campaignGoal", e.target.value)}
              rows={2}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="target-audience">Target audience</Label>
            <Textarea
              id="target-audience"
              value={form.targetAudience}
              onChange={(e) => update("targetAudience", e.target.value)}
              rows={2}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="budget">Budget range</Label>
              <Input
                id="budget"
                value={form.budgetRange}
                onChange={(e) => update("budgetRange", e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="timeline">Timeline</Label>
              <Input
                id="timeline"
                value={form.timeline}
                onChange={(e) => update("timeline", e.target.value)}
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="deliverables">Deliverables</Label>
            <Textarea
              id="deliverables"
              value={form.deliverables}
              onChange={(e) => update("deliverables", e.target.value)}
              rows={2}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="notes">Additional notes</Label>
            <Textarea
              id="notes"
              value={form.additionalNotes}
              onChange={(e) => update("additionalNotes", e.target.value)}
              rows={2}
            />
          </div>
        </CardContent>
        <CardFooter>
          <Button className="w-full" onClick={handleSubmit}>
            <Send className="mr-2 h-4 w-4" />
            Submit intake form
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
