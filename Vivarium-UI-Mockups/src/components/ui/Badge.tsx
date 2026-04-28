import * as React from "react"
import { cn } from "@/lib/utils"

export interface BadgeProps {
  className?: string;
  children?: React.ReactNode;
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "warning";
}

function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors",
        {
          "bg-slate-900 text-slate-50": variant === "default",
          "bg-slate-100 text-slate-700": variant === "secondary",
          "bg-red-100 text-red-700": variant === "destructive",
          "text-slate-900 border border-slate-200": variant === "outline",
          "bg-green-100 text-green-700": variant === "success",
          "bg-yellow-100 text-yellow-700": variant === "warning",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
