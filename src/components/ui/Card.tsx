"use client";

import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "glass" | "glass-strong" | "gradient-border";
  hover?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "glass", hover = false, padding = "md", children, ...props }, ref) => {
    const variants = {
      default: "bg-card-bg border border-border",
      glass: "glass",
      "glass-strong": "glass-strong",
      "gradient-border": "gradient-border",
    };

    const paddings = {
      none: "",
      sm: "p-4",
      md: "p-6 sm:p-8",
      lg: "p-8 sm:p-10",
    };

    const hoverStyles = hover
      ? "card-lift"
      : "";

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-2xl transition-all duration-300",
          variants[variant],
          paddings[padding],
          hoverStyles,
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

// These interfaces intentionally extend HTMLAttributes without adding new properties
// to maintain consistent typing across Card sub-components
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {}
export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("mb-4", className)} {...props} />
  )
);
CardHeader.displayName = "CardHeader";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {}
export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={cn("font-heading text-xl font-semibold text-primary-text", className)}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}
export const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p ref={ref} className={cn("text-muted-text text-sm mt-1", className)} {...props} />
  )
);
CardDescription.displayName = "CardDescription";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}
export const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn("", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {}
export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("mt-4 pt-4 border-t border-border/50 flex items-center gap-2", className)}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";