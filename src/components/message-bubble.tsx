import type { TextMessage } from "@/lib/types";
import { formatTime } from "@/lib/offer-utils";
import { cn } from "@/lib/utils";
import { Check, CheckCheck } from "lucide-react";

interface MessageBubbleProps {
  message: TextMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isBrand = message.sender === "brand";

  return (
    <div
      className={cn(
        "flex flex-col gap-1 max-w-[75%]",
        isBrand ? "ml-auto items-end" : "mr-auto items-start"
      )}
    >
      <div
        className={cn(
          "rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
          isBrand
            ? "rounded-br-md bg-primary text-primary-foreground"
            : "rounded-bl-md bg-muted text-foreground"
        )}
      >
        {message.body}
      </div>
      <div className="flex items-center gap-1 px-1 text-[11px] text-muted-foreground">
        <span>{formatTime(message.createdAt)}</span>
        {isBrand && (
          message.read ? (
            <CheckCheck className="h-3 w-3 text-blue-500" />
          ) : (
            <Check className="h-3 w-3" />
          )
        )}
      </div>
    </div>
  );
}
