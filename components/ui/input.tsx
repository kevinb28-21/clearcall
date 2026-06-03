import * as React from "react";
import { cn } from "@/lib/utils";

const fieldStyles =
  "flex w-full rounded-xl border border-stone-700/50 bg-stone-900/40 px-4 text-sm text-stone-100 placeholder:text-stone-500 transition-colors focus-visible:border-stone-500/70 focus-visible:bg-stone-900/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stone-600/30";

export function Input({ className, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldStyles, "h-11 py-2", className)} {...props} />;
}

export function Textarea({ className, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(fieldStyles, "min-h-[120px] py-3", className)} {...props} />;
}

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn("text-xs font-medium uppercase tracking-wider text-stone-500", className)}
      {...props}
    />
  );
}

export function Select({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select className={cn(fieldStyles, "h-11 py-2", className)} {...props} />;
}
