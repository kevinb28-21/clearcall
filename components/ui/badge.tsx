import { cn } from "@/lib/utils";
import type { DecisionStatus } from "@prisma/client";

const styles: Record<DecisionStatus, string> = {
  DRAFT: "bg-slate-100 text-slate-700",
  ACTIVE: "bg-blue-100 text-blue-800",
  REVIEW_DUE: "bg-amber-100 text-amber-900",
  COMPLETED: "bg-emerald-100 text-emerald-800",
  ARCHIVED: "bg-slate-100 text-slate-500",
};

export function Badge({
  className,
  status,
  children,
}: {
  className?: string;
  status?: DecisionStatus;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        status ? styles[status] : "bg-slate-100 text-slate-700",
        className,
      )}
    >
      {children}
    </span>
  );
}
