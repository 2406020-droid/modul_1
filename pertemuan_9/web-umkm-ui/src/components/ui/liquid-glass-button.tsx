"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center cursor-pointer justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-primary-foreground hover:bg-destructive/90",
        cool: "dark:inset-shadow-2xs dark:inset-shadow-white/10 bg-linear-to-t border border-b-2 border-zinc-950/40 from-primary to-primary/85 shadow-md shadow-primary/20 ring-1 ring-inset ring-white/25 transition-[filter] duration-200 hover:brightness-110 active:brightness-90 dark:border-x-0 text-primary-foreground dark:text-primary-foreground dark:border-t-0 dark:border-primary/50 dark:ring-white/5",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

const liquidbuttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#6E1F2F]/50 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-[#6E1F2F] text-[#1B1416] shadow-lg shadow-[#6E1F2F]/25 hover:bg-[#5A1826] hover:shadow-[#6E1F2F]/30",
        light:
          "bg-[#F8F5F0] text-[#1B1416] shadow-lg shadow-black/10 hover:bg-[#EDE6DD]",
        glass:
          "border border-[#6E1F2F]/20 bg-[#EDE6DD] text-[#6E1F2F] hover:border-[#6E1F2F]/30 hover:bg-[#E4DACF]",
        outline:
          "border border-[#6E1F2F]/30 bg-transparent text-[#6E1F2F] hover:bg-[#6E1F2F]/5",
        ghost: "bg-transparent text-[#1B1416] hover:bg-[#EDE6DD]",
        secondary:
          "border border-[#D9CFC2] bg-[#EDE6DD] text-[#1B1416] hover:bg-[#E4DACF]",
        destructive: "bg-red-600 text-white hover:bg-red-500",
        link: "bg-transparent text-[#6E1F2F] underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        default: "h-11 px-5",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface LiquidButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof liquidbuttonVariants> {
  asChild?: boolean;
}

function LiquidButton({
  className,
  variant,
  size,
  asChild = false,
  children,
  ...props
}: LiquidButtonProps) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(
        "relative isolate overflow-hidden",
        liquidbuttonVariants({ variant, size }),
        className
      )}
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#EDE6DD]/20 to-transparent opacity-60"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </Comp>
  );
}

type ColorVariant =
  | "default"
  | "primary"
  | "success"
  | "error"
  | "gold"
  | "bronze";

interface MetalButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ColorVariant;
}

const MetalButton = React.forwardRef<HTMLButtonElement, MetalButtonProps>(
  ({ className, variant = "default", ...props }, ref) => (
    <button
      ref={ref}
      data-variant={variant}
      className={cn(
        "inline-flex h-11 items-center justify-center rounded-xl border border-[#E3D9CD]/15 bg-[#EDE6DD]/10 px-5 text-sm font-semibold text-[#1B1416] backdrop-blur-md transition-colors hover:bg-[#E4DACF]/15",
        className
      )}
      {...props}
    />
  )
);
MetalButton.displayName = "MetalButton";

export {
  Button,
  buttonVariants,
  liquidbuttonVariants,
  LiquidButton,
  MetalButton,
};
