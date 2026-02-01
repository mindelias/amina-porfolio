// components/ui/button.tsx
import * as React from "react";
import { cn } from "@/lib/utils";

export const LoadingSpinner: React.FC = () => (
  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mx-auto" />
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "destructive" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  loadingText?: string;
  fullWidth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      loadingText = "Loading...",
      fullWidth = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    // Variant styles using design tokens
    const variantClass = {
      primary: 'btn-base btn-primary',
      secondary: 'btn-base btn-secondary',
      destructive: 'btn-base btn-destructive',
      outline: 'btn-base btn-outline',
      ghost: 'btn-base btn-ghost',
    }[variant];

    // Size styles
    const sizes = {
      sm: "h-9 px-3 text-sm rounded-full",
      md: "h-14 px-6 text-base rounded-full",
      lg: "h-16 px-8 text-lg rounded-full",
    };

    return (
      <button
        ref={ref}
        className={cn(
          variantClass,
          sizes[size],
          fullWidth && "w-full",
          (disabled || isLoading) && "opacity-50 cursor-not-allowed",
          className
        )}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <LoadingSpinner />}
        {isLoading ? loadingText || children : children}
      </button>
    );
  }
);

Button.displayName = "Button";

export { Button };
