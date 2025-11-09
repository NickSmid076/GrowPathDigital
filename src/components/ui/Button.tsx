"use client";

import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 ease-gp focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gp-teal focus-visible:ring-offset-2 focus-visible:ring-offset-[#050c17] disabled:pointer-events-none disabled:opacity-50 min-h-[48px]",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-gp-emerald to-gp-teal text-[#04121F] shadow-[0_24px_80px_-40px_rgba(0,224,198,0.8)] hover:-translate-y-0.5 hover:scale-[1.01] hover:brightness-110",
        secondary:
          "bg-white/10 border border-white/30 text-white backdrop-blur-xl hover:-translate-y-0.5 hover:scale-[1.01] hover:bg-white/20",
        outline:
          "border border-white/40 text-white/80 hover:border-gp-teal hover:text-gp-teal hover:bg-white/5",
        ghost:
          "text-white/70 hover:text-gp-teal hover:bg-white/5",
        destructive:
          "bg-red-500 text-white hover:bg-red-600",
      },
      size: {
        sm: "px-4 py-2 text-sm min-h-[40px]",
        md: "px-6 py-3 text-base min-h-[48px]",
        lg: "px-8 py-4 text-lg min-h-[56px]",
        xl: "px-10 py-4 text-lg min-h-[60px]",
      },
      fullWidth: {
        true: "w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  href?: string;
  external?: boolean;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  "data-cta"?: string;
  "data-location"?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      fullWidth,
      asChild = false,
      href,
      external = false,
      icon,
      iconPosition = "right",
      children,
      "data-cta": dataCta,
      "data-location": dataLocation,
      ...props
    },
    ref
  ) => {
    const classes = cn(buttonVariants({ variant, size, fullWidth, className }));
    
    // Tracking attributes
    const trackingProps = {
      ...(dataCta && { "data-cta": dataCta }),
      ...(dataLocation && { "data-location": dataLocation }),
    };

    // Icon rendering
    const iconElement = icon && (
      <span className={cn(
        "transition-transform duration-300",
        iconPosition === "right" && "group-hover:translate-x-0.5",
        iconPosition === "left" && "group-hover:-translate-x-0.5"
      )}>
        {icon}
      </span>
    );

    // If href is provided, render as Link or anchor
    if (href) {
      if (external) {
        return (
          <a
            href={href}
            className={cn(classes, "group")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={typeof children === "string" ? children : undefined}
            {...trackingProps}
          >
            {iconPosition === "left" && iconElement}
            {children}
            {iconPosition === "right" && iconElement}
          </a>
        );
      }

      return (
        <Link
          href={href}
          className={cn(classes, "group")}
          aria-label={typeof children === "string" ? children : undefined}
          {...trackingProps}
        >
          {iconPosition === "left" && iconElement}
          {children}
          {iconPosition === "right" && iconElement}
        </Link>
      );
    }

    // Render as button
    return (
      <button
        className={cn(classes, "group")}
        ref={ref}
        aria-label={typeof children === "string" ? children : undefined}
        {...trackingProps}
        {...props}
      >
        {iconPosition === "left" && iconElement}
        {children}
        {iconPosition === "right" && iconElement}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
