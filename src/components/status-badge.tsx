import { Badge } from "@/components/ui/badge";
import type { DealStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const STATUS_CONFIG: Record<
  DealStatus,
  { label: string; className: string }
> = {
  new_inquiry: {
    label: "New inquiry",
    className: "bg-blue-50 text-blue-700 border-blue-200",
  },
  intake_received: {
    label: "Intake received",
    className: "bg-indigo-50 text-indigo-700 border-indigo-200",
  },
  in_discussion: {
    label: "In discussion",
    className: "bg-amber-50 text-amber-700 border-amber-200",
  },
  offer_on_table: {
    label: "Offer on table",
    className: "bg-violet-50 text-violet-700 border-violet-200",
  },
  counter_pending: {
    label: "Counter pending",
    className: "bg-orange-50 text-orange-700 border-orange-200",
  },
  accepted: {
    label: "Accepted",
    className: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  declined: {
    label: "Declined",
    className: "bg-red-50 text-red-600 border-red-200",
  },
  closed: {
    label: "Closed",
    className: "bg-zinc-100 text-zinc-600 border-zinc-200",
  },
};

interface StatusBadgeProps {
  status: DealStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge
      variant="outline"
      className={cn("text-xs font-medium", config.className, className)}
    >
      {config.label}
    </Badge>
  );
}
