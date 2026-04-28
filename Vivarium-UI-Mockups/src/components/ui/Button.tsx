import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link" | "danger" | "success"
  size?: "default" | "sm" | "lg" | "icon"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-blue-600 disabled:pointer-events-none disabled:opacity-50",
          {
            "bg-blue-600 text-white hover:bg-blue-700": variant === "default",
            "border border-slate-200 bg-transparent hover:bg-slate-50 text-slate-700": variant === "outline",
            "hover:bg-slate-100 hover:text-slate-900 text-slate-700": variant === "ghost",
            "text-blue-600 underline-offset-4 hover:underline": variant === "link",
            "bg-red-600 text-white hover:bg-red-700": variant === "danger",
            "bg-green-600 text-white hover:bg-green-700": variant === "success",
            "h-9 px-4 py-1.5 text-sm": size === "default",
            "h-8 px-3 text-xs": size === "sm",
            "h-10 px-8 text-sm": size === "lg",
            "h-9 w-9 text-sm": size === "icon",
          },
          className
        )}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
