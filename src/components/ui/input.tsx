import * as React from "react";
import { cn } from "@/lib/utils";
import { Eye, EyeOff } from "lucide-react";
import useScrollLock from "@/hooks/useScrollLock";

export type InputProps = {
  error?: boolean;
  showPasswordToggle?: boolean;
} & React.ComponentProps<"input">;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", error, showPasswordToggle, onFocus, onBlur, ...props }, ref) => {
    const [showPassword, setShowPassword] = React.useState(false);
    const isPasswordField = type === "password";
    const shouldShowToggle = isPasswordField && showPasswordToggle;
    const { handleInputFocus, handleInputBlur, isMobile } = useScrollLock();

    const inputType = shouldShowToggle && showPassword ? "text" : type;

    const togglePasswordVisibility = () => {
      setShowPassword(!showPassword);
    };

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
      (e: React.FocusEvent<HTMLInputElement>) => {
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
      (e: React.FocusEvent<HTMLInputElement>) => {
        if (isMobile) {
          handleInputBlur();
        }
        onBlur?.(e);
      },
      [handleInputBlur, isMobile, onBlur]
    );

    return (
      <div className="relative">
        <input
          type={inputType}
          className={cn(
            "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
            error && "border-destructive focus-visible:ring-destructive",
            shouldShowToggle && "pr-10",
            className
          )}
          ref={ref}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...props}
        />
        {shouldShowToggle && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground focus:outline-none focus:text-foreground transition-colors"
            tabIndex={-1}
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        )}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
