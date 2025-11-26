import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import type { DateRange } from "react-day-picker";
import { Text } from "@/components/ui/text";

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [disabledDate, setDisabledDate] = useState<Date | undefined>(undefined);
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [dualMonthRange, setDualMonthRange] = useState<DateRange | undefined>(undefined);
  const [dualMonthSingle, setDualMonthSingle] = useState<Date | undefined>(undefined);
  const [footerDate, setFooterDate] = useState<Date | undefined>(new Date());

  return (
    <div className="space-y-6">
      {/* Top row: Dual month calendars */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Dual Month Range Selection */}
        <div className="space-y-3">
          <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
            Dual Month Range Selection
          </Text>
          <div className="flex flex-col gap-3">
            <Calendar
              mode="range"
              selected={dualMonthRange}
              onSelect={setDualMonthRange}
              numberOfMonths={2}
              className="rounded-md border"
            />
            {dualMonthRange?.from && (
              <Text type="body" className="text-muted-foreground">
                {dualMonthRange.to ? (
                  <>
                    From: {dualMonthRange.from.toLocaleDateString()} - To:{" "}
                    {dualMonthRange.to.toLocaleDateString()}
                  </>
                ) : (
                  <>From: {dualMonthRange.from.toLocaleDateString()}</>
                )}
              </Text>
            )}
          </div>
        </div>

        {/* Dual Month Single Selection */}
        <div className="space-y-3">
          <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
            Dual Month Single Selection
          </Text>
          <div className="flex flex-col gap-3">
            <Calendar
              mode="single"
              selected={dualMonthSingle}
              onSelect={setDualMonthSingle}
              numberOfMonths={2}
              className="rounded-md border"
            />
            {dualMonthSingle && (
              <Text type="body" className="text-muted-foreground">
                Selected: {dualMonthSingle.toLocaleDateString()}
              </Text>
            )}
          </div>
        </div>
      </div>

      {/* Bottom row: Small calendars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Single Date Selection */}
        <div className="space-y-3">
          <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
            Single Date Selection
          </Text>
          <div className="flex flex-col gap-3">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
            {date && (
              <Text type="body" className="text-muted-foreground">
                Selected: {date.toLocaleDateString()}
              </Text>
            )}
          </div>
        </div>

        {/* Date Range Selection */}
        <div className="space-y-3">
          <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
            Date Range Selection
          </Text>
          <div className="flex flex-col gap-3">
            <Calendar
              mode="range"
              selected={dateRange}
              onSelect={setDateRange}
              className="rounded-md border"
            />
            {dateRange?.from && (
              <Text type="body" className="text-muted-foreground">
                {dateRange.to ? (
                  <>
                    From: {dateRange.from.toLocaleDateString()} - To:{" "}
                    {dateRange.to.toLocaleDateString()}
                  </>
                ) : (
                  <>From: {dateRange.from.toLocaleDateString()}</>
                )}
              </Text>
            )}
          </div>
        </div>

        {/* With Disabled Dates */}
        <div className="space-y-3">
          <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
            With Disabled Dates
          </Text>
          <Calendar
            mode="single"
            selected={disabledDate}
            onSelect={setDisabledDate}
            disabled={(date) =>
              date < new Date() || date < new Date("1900-01-01")
            }
            className="rounded-md border"
          />
        </div>

        {/* With Footer */}
        <div className="space-y-3">
          <Text type="body" weight="medium" as="h4" className="text-muted-foreground">
            With Footer Actions
          </Text>
          <div className="space-y-3">
            <Calendar
              mode="single"
              selected={footerDate}
              onSelect={setFooterDate}
              className="rounded-md border"
            />
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFooterDate(new Date())}
              >
                Today
              </Button>
              <Button variant="outline" size="sm" onClick={() => setFooterDate(undefined)}>
                Clear
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
