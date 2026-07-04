import type { SystemMessage as SystemMessageType } from "@/lib/types";
import { formatTime } from "@/lib/offer-utils";

interface SystemMessageProps {
  message: SystemMessageType;
}

export function SystemMessage({ message }: SystemMessageProps) {
  return (
    <div className="flex justify-center py-2">
      <div className="rounded-full bg-muted/60 px-4 py-1.5 text-xs text-muted-foreground">
        {message.body}
        <span className="ml-2 opacity-60">{formatTime(message.createdAt)}</span>
      </div>
    </div>
  );
}
