import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        success: "border-transparent bg-success text-success-foreground",
        warning: "border-transparent bg-warning text-warning-foreground",
        trust: "border-transparent bg-trust text-trust-foreground",
        available: "border-transparent bg-success/10 text-success border-success/30",
        busy: "border-transparent bg-warning/10 text-warning border-warning/30",
        unavailable: "border-transparent bg-destructive/10 text-destructive border-destructive/30",
        bronze: "border-transparent bg-gradient-to-r from-amber-600 to-amber-500 text-white",
        silver: "border-transparent bg-gradient-to-r from-slate-400 to-slate-300 text-slate-800",
        gold: "border-transparent bg-gradient-to-r from-yellow-500 to-amber-400 text-amber-900",
        platinum: "border-transparent bg-gradient-to-r from-slate-600 to-slate-400 text-white",
        bloodType: "border-2 border-primary bg-primary/10 text-primary font-bold text-sm px-3 py-1",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
