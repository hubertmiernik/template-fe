import * as React from "react";
import { cn } from "@/lib/utils";
import useScrollLock from "@/hooks/useScrollLock";

export type TextareaProps = {
  error?: boolean;
} & React.ComponentProps<"textarea">;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, onFocus, onBlur, ...props }, ref) => {
    const { handleInputFocus, handleInputBlur, isMobile } = useScrollLock();

    // Find scroll container for mobile scroll lock
    const findScrollContainer = (element: HTMLElement | null): HTMLElement | null => {
      if (!element) return null;

      let current = element.parentElement;
      while (current) {
        const overflow = window.getComputedStyle(current).overflowY;
        if (overflow === "auto" || overflow === "scroll") {
          return current;
        }
        current = current.parentElement;
      }
      return null;
    };

    // Handle focus with scroll lock
    const handleFocus = React.useCallback(
      (e: React.FocusEvent<HTMLTextAreaElement>) => {
        if (isMobile) {
          const scrollContainer = findScrollContainer(e.currentTarget);
          handleInputFocus(scrollContainer);
        }
        onFocus?.(e);
      },
      [handleInputFocus, isMobile, onFocus]
    );

    // Handle blur with scroll unlock
    const handleBlur = React.useCallback(
      (e: React.FocusEvent<HTMLTextAreaElement>) => {
        if (isMobile) {
          handleInputBlur();
        }
        onBlur?.(e);
      },
      [handleInputBlur, isMobile, onBlur]
    );

    return (
      <textarea
        className={cn(
          "flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm resize-none",
          error && "border-destructive focus-visible:ring-destructive",
          className
        )}
        ref={ref}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
