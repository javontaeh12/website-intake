import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "destructive" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled}
        className={cn(
          "inline-flex items-center justify-center font-semibold tracking-wide transition-all duration-200 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40",
          {
            "rounded-lg bg-primary text-secondary shadow-sm active:bg-primary-hover":
              variant === "primary",
            "rounded-lg bg-secondary text-white active:bg-secondary-light":
              variant === "secondary",
            "rounded-lg bg-destructive text-white active:bg-red-700":
              variant === "destructive",
            "rounded-lg active:bg-muted text-muted-foreground":
              variant === "ghost",
            "rounded-lg border border-border bg-white text-foreground active:bg-muted":
              variant === "outline",
          },
          {
            "min-h-[40px] px-4 text-sm": size === "sm",
            "min-h-[46px] px-5 text-[15px]": size === "md",
            "min-h-[52px] px-6 text-base": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
export { Button };
