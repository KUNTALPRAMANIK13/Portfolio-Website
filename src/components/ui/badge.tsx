import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline";
}

const styles: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default:
    "border border-blue-300/50 bg-blue-50/80 dark:bg-blue-400/10 text-blue-700 dark:text-blue-300",
  secondary:
    "border border-slate-200 dark:border-white/15 bg-white/70 dark:bg-white/5 text-foreground",
  outline:
    "border border-slate-200 dark:border-white/20 bg-transparent text-foreground",
};

export function Badge({
  className,
  variant = "secondary",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs backdrop-blur",
        styles[variant],
        className
      )}
      {...props}
    />
  );
}
