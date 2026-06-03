import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#090a0c] disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-stone-100 text-stone-900 shadow-md shadow-black/30 hover:bg-white",
        secondary:
          "border border-stone-600/50 bg-stone-900/50 text-stone-200 hover:border-stone-500/60 hover:bg-stone-800/60",
        outline:
          "border border-stone-500/40 bg-transparent text-stone-300 hover:bg-stone-800/40 hover:border-stone-400/50",
        ghost: "text-stone-400 hover:bg-stone-800/40 hover:text-stone-100",
        destructive: "bg-rose-900/80 text-rose-100 hover:bg-rose-800/90",
      },
      size: {
        default: "h-11 px-5 py-2",
        sm: "h-9 px-3 text-xs",
        lg: "h-12 px-7 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { buttonVariants };
