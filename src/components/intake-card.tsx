import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { IntakeForm } from "@/lib/types";
import { FileText } from "lucide-react";

interface IntakeCardProps {
  intake: IntakeForm;
  brandName: string;
}

export function IntakeCard({ intake, brandName }: IntakeCardProps) {
  const fields = [
    { label: "Campaign goal", value: intake.campaignGoal },
    { label: "Target audience", value: intake.targetAudience },
    { label: "Budget range", value: intake.budgetRange },
    { label: "Timeline", value: intake.timeline },
    { label: "Deliverables", value: intake.deliverables },
    { label: "Additional notes", value: intake.additionalNotes },
  ];

  return (
    <div className="mx-auto w-full max-w-md py-2">
      <Card className="border-indigo-100 bg-indigo-50/30 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-100">
              <FileText className="h-4 w-4 text-indigo-600" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">
                Intake form
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                Submitted by {brandName}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          {fields.map((field) => (
            <div key={field.label}>
              <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                {field.label}
              </p>
              <p className="mt-0.5 text-sm leading-relaxed">{field.value}</p>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
