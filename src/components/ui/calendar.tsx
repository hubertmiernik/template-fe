import { ChevronLeft, ChevronRight } from "lucide-react";
import "react-day-picker/style.css";

import { cn } from "@/lib/utils";
import { DayPicker, DayButton, type DayButtonProps } from "react-day-picker";

function CustomDayButton(props: DayButtonProps) {
  const { day, modifiers, ...buttonProps } = props;

  // Handle range_start with layered effect
  if (modifiers.range_start) {
    return (
      <button
        {...buttonProps}
        className="flex items-center justify-center bg-accent w-full h-full rounded-l-md text-sm relative z-10"
      >
        <div className="bg-primary text-primary-foreground w-full h-full rounded-md flex items-center justify-center font-normal transition-colors hover:bg-primary/90 cursor-pointer">
          {day.date.getDate()}
        </div>
      </button>
    );
  }

  // Handle range_end with layered effect (mirrored)
  if (modifiers.range_end) {
    return (
      <button
        {...buttonProps}
        className="flex items-center justify-center bg-accent w-full h-full rounded-r-md text-sm relative z-10"
      >
        <div className="bg-primary text-primary-foreground w-full h-full rounded-md flex items-center justify-center font-normal transition-colors hover:bg-primary/90 cursor-pointer">
          {day.date.getDate()}
        </div>
      </button>
    );
  }

  // Handle range_middle with special hover effect
  if (modifiers.range_middle) {
    return (
      <DayButton
        {...buttonProps}
        day={day}
        modifiers={modifiers}
        className={cn(
          "h-9 w-9 p-0 font-normal bg-transparent transition-colors cursor-pointer rounded-md",
          "hover:bg-primary/80 hover:text-primary-foreground hover:z-20",
        )}
      />
    );
  }

  // Regular days (selected, today, or default)
  return (
    <DayButton
      {...buttonProps}
      day={day}
      modifiers={modifiers}
      className={cn(
        "h-9 w-9 p-0 font-normal bg-transparent transition-colors cursor-pointer rounded-md",
        modifiers.selected ? "hover:bg-primary/90" : "hover:bg-accent",
      )}
    />
  );
}

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      navLayout="around"
      className={cn("w-fit p-3", className)}
      classNames={{
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "-space-y-2",
        caption: "flex justify-center pt-1 relative items-center w-full",
        caption_label: "text-sm font-medium",
        nav: "flex items-center",
        month_grid: "w-full border-collapse space-y-1",
        weekdays: "flex",
        weekday:
          "text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]",
        week: "flex w-full mt-2",
        day: "h-9 w-9 text-center text-sm p-0 relative focus-within:relative focus-within:z-20 text-foreground",
        day_button: "",
        range_end: "day-range-end",
        selected:
          "bg-primary text-primary-foreground rounded-md transition-colors",
        today: "bg-accent text-accent-foreground rounded-md",
        outside:
          "text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        disabled: "text-muted-foreground opacity-50",
        range_middle:
          "aria-selected:bg-accent aria-selected:text-accent-foreground rounded-none",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        DayButton: CustomDayButton,
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
      {...props}
    />
  );
}
Calendar.displayName = "Calendar";

export { Calendar };
