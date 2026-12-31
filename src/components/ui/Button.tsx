"use client";

import { forwardRef, ButtonHTMLAttributes, ReactNode, isValidElement, cloneElement, ReactElement } from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      icon,
      iconPosition = "left",
      fullWidth = false,
      disabled,
      children,
      asChild = false,
      ...props
    },
    ref
  ) => {
    const baseStyles = "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-accent focus-visible:ring-offset-2 focus-visible:ring-offset-primary-bg disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
      primary: "theme-action shadow-lg shadow-primary-accent/30 hover:shadow-xl hover:shadow-primary-accent/40 hover:-translate-y-0.5 active:translate-y-0",
      secondary: "bg-card-bg text-primary-text border border-border hover:border-primary-accent/50 hover:bg-secondary-bg hover:text-primary-accent",
      outline: "border-2 border-primary-accent text-primary-accent hover:bg-primary-accent/10 hover:text-primary-accent",
      ghost: "text-muted-text hover:text-primary-text hover:bg-secondary-bg",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base",
      lg: "px-8 py-4 text-lg",
    };

    const buttonContent = loading ? (
      <>
        <svg
          className="animate-spin h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        <span>Loading...</span>
      </>
    ) : (
      <>
        {icon && iconPosition === "left" && <span className="flex-shrink-0">{icon}</span>}
        {children}
        {icon && iconPosition === "right" && <span className="flex-shrink-0">{icon}</span>}
      </>
    );

    if (asChild && isValidElement(children)) {
      const child = children as ReactElement<Record<string, unknown>>;
      const childClassName = (child.props.className as string) ?? "";
      return cloneElement(child, {
        ...child.props,
        className: cn(baseStyles, variants[variant], sizes[size], fullWidth && "w-full", childClassName),
        disabled: disabled || loading,
        ...props,
      } as Record<string, unknown>);
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], fullWidth && "w-full", className)}
        disabled={disabled || loading}
        {...props}
      >
        {buttonContent}
      </button>
    );
  }
);

Button.displayName = "Button";