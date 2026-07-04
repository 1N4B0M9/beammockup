"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDeals } from "@/lib/deal-store";
import type { DealFlow } from "@/lib/types";
import { formatDate, formatTime } from "@/lib/offer-utils";
import { Calendar, Video } from "lucide-react";
import { useState } from "react";

interface CallSchedulerProps {
  deal: DealFlow;
}

const TIME_SLOTS = [
  "9:00 AM",
  "10:00 AM",
  "11:00 AM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
];

export function CallScheduler({ deal }: CallSchedulerProps) {
  const { dispatch } = useDeals();
  const [date, setDate] = useState(
    new Date(Date.now() + 2 * 86400000).toISOString().slice(0, 10)
  );
  const [time, setTime] = useState("2:00 PM");
  const [duration, setDuration] = useState("30 min");

  const handleSchedule = () => {
    dispatch({
      type: "SCHEDULE_CALL",
      scheduledAt: new Date(`${date}T12:00:00`).toISOString(),
      duration,
    });
  };

  if (deal.kickoffCall) {
    return (
      <div className="mx-auto w-full max-w-md py-2">
        <Card className="border-emerald-200 bg-emerald-50/30">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100">
                <Video className="h-4 w-4 text-emerald-600" />
              </div>
              <CardTitle className="text-sm font-semibold">
                Call scheduled
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-sm">
            <p className="font-medium">
              {formatDate(deal.kickoffCall.scheduledAt)} at{" "}
              {formatTime(deal.kickoffCall.scheduledAt)}
            </p>
            <p className="text-muted-foreground">
              {deal.kickoffCall.duration} with {deal.creator.name}
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md py-4">
      <Card className="border-violet-200 bg-violet-50/20 shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100">
              <Calendar className="h-4 w-4 text-violet-600" />
            </div>
            <div>
              <CardTitle className="text-sm font-semibold">
                Pick a time for your call
              </CardTitle>
              <p className="text-xs text-muted-foreground">
                {deal.creator.name} will get a calendar invite
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3 pt-0">
          <div className="grid gap-2">
            <Label htmlFor="call-date">Date</Label>
            <Input
              id="call-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label htmlFor="call-time">Time</Label>
              <Select value={time} onValueChange={(v) => v && setTime(v)}>
                <SelectTrigger id="call-time">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {TIME_SLOTS.map((slot) => (
                    <SelectItem key={slot} value={slot}>
                      {slot}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="call-duration">Duration</Label>
              <Select
                value={duration}
                onValueChange={(v) => v && setDuration(v)}
              >
                <SelectTrigger id="call-duration">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15 min">15 min</SelectItem>
                  <SelectItem value="30 min">30 min</SelectItem>
                  <SelectItem value="45 min">45 min</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <Button
            className="w-full bg-violet-600 hover:bg-violet-700"
            onClick={handleSchedule}
          >
            <Video className="mr-2 h-4 w-4" />
            Confirm call
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
