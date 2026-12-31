"use client";

import { forwardRef, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "secondary" | "success" | "warning" | "outline";
  size?: "sm" | "md" | "lg";
  dot?: boolean;
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "default", size = "md", dot = false, children, ...props }, ref) => {
    const variants = {
      default: "bg-secondary-bg text-muted-text border border-border",
      primary: "bg-primary-accent/20 text-primary-accent border border-primary-accent/30",
      secondary: "bg-secondary-accent/20 text-secondary-accent border border-secondary-accent/30",
      success: "bg-green-500/20 text-success-text border border-green-500/30",
      warning: "bg-yellow-500/20 text-warning-text border border-yellow-500/30",
      outline: "bg-transparent text-primary-text border border-border",
    };

    const sizes = {
      sm: "px-2 py-0.5 text-xs",
      md: "px-3 py-1 text-sm",
      lg: "px-4 py-1.5 text-base",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 font-medium rounded-full",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              variant === "primary" && "bg-primary-accent",
              variant === "secondary" && "bg-secondary-accent",
              variant === "success" && "bg-green-500",
              variant === "warning" && "bg-yellow-500",
              variant === "default" && "bg-muted-text",
              variant === "outline" && "bg-border"
            )}
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";