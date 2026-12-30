import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "border-primary/30 bg-accent text-accent-foreground",
        secondary: "border-secondary/30 bg-secondary/15 text-secondary dark:text-purple-300",
        outline: "border-border bg-transparent text-muted-foreground",
        low: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
        medium: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
        high: "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300",
        critical: "border-red-500/50 bg-red-500/20 text-red-800 dark:text-red-200 font-semibold",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
