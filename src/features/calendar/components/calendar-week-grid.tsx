"use client";

import { useMemo } from "react";
import { cn } from "@/lib/utils";
import {
  formatClock,
  formatDayHeader,
  timeSlotMinutes,
  toDateKey,
  weekdays,
} from "../lib";
import type { SlotStatus } from "../types";

const CELL_STATUS: Record<SlotStatus, string> = {
  available: "bg-success/15 hover:bg-success/25",
  busy: "bg-destructive/15 cursor-not-allowed",
  selected: "bg-primary/25 hover:bg-primary/35 ring-primary/40 ring-1",
  blocked: "bg-muted cursor-not-allowed",
};

export function CalendarWeekGrid({
  weekStart,
  locale,
  slotMap,
  singleDay = false,
  onToggleSlot,
}: {
  weekStart: Date;
  locale: string;
  slotMap: Map<string, SlotStatus>;
  singleDay?: boolean;
  onToggleSlot: (date: string, startMinutes: number) => void;
}) {
  const displayDays = useMemo(
    () => (singleDay ? [weekStart] : weekdays(weekStart)),
    [singleDay, weekStart],
  );
  const times = useMemo(() => timeSlotMinutes(), []);

  return (
    <div className="bg-card theme-1:border-primary/10 overflow-hidden rounded-xl border">
      <div className="max-h-[min(70vh,720px)] overflow-auto">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead className="bg-muted/50 sticky top-0 z-10">
            <tr>
              <th className="text-muted-foreground w-16 px-2 py-2 text-left text-xs font-medium" />
              {displayDays.map((day) => (
                <th
                  key={toDateKey(day)}
                  className="text-foreground border-border border-l px-2 py-2 text-center text-xs font-medium"
                >
                  {formatDayHeader(day, locale)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {times.map((minutes) => (
              <tr key={minutes} className="border-border border-t">
                <th
                  scope="row"
                  className="text-muted-foreground px-2 py-0 text-left text-[11px] font-normal tabular-nums"
                >
                  {formatClock(minutes)}
                </th>
                {displayDays.map((day) => {
                  const date = toDateKey(day);
                  const status = slotMap.get(`${date}:${minutes}`);
                  const locked = status === "busy" || status === "blocked";
                  return (
                    <td
                      key={`${date}:${minutes}`}
                      className="border-border h-7 border-l p-0.5"
                    >
                      <button
                        type="button"
                        disabled={locked}
                        aria-label={`${formatDayHeader(day, locale)} ${formatClock(minutes)}`}
                        onClick={() => onToggleSlot(date, minutes)}
                        className={cn(
                          "size-full min-h-6 rounded-sm transition-colors",
                          status
                            ? CELL_STATUS[status]
                            : "hover:bg-primary/5 theme-1:hover:bg-primary/10 cursor-pointer",
                          locked && "pointer-events-none",
                        )}
                      />
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
