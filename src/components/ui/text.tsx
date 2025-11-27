import * as React from "react";
import { cn } from "@/lib/utils";

export type TextProps = {
  children?: React.ReactNode;
  type?: "caption" | "body" | "lead" | "subtitle" | "title" | "heading";
  weight?: "light" | "normal" | "medium" | "semibold" | "bold";
  italic?: boolean;
  as?: "p" | "span" | "div" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "label";
  className?: string;
  ref?: React.Ref<HTMLElement>;
};

const Text = React.forwardRef<HTMLElement, TextProps>(
  (
    {
      type = "body",
      weight,
      italic = false,
      as = "p",
      children,
      className,
      ...props
    },
    ref
  ) => {
    const baseStyles = "text-foreground";

    const typeStyles: Record<NonNullable<TextProps["type"]>, string> = {
      caption: "text-xs md:text-xs",
      body: "text-sm md:text-sm",
      lead: "text-base md:text-base",
      subtitle: "text-lg md:text-lg",
      title: "text-xl md:text-xl font-medium",
      heading: "text-2xl md:text-3xl",
    };

    const weightStyles = {
      light: "font-light",
      normal: "font-normal",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold",
    };

    const Tag = as;

    return (
      <Tag
        // eslint-disable-next-line @typescript-eslint/no-explicit-any -- polymorphic component requires any for ref
        ref={ref as any}
        className={cn(
          baseStyles,
          typeStyles[type],
          weight && weightStyles[weight],
          italic && "italic",
          className,
        )}
        {...props}
      >
        {children}
      </Tag>
    );
  }
);

Text.displayName = "Text";

export { Text };
