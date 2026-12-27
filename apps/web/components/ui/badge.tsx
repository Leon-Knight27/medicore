import { cn } from "@/lib/format";

type BadgeVariant = "teal" | "navy" | "slate" | "amber" | "outline" | "white";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  teal: "bg-teal-50 text-teal-700 border border-teal-100",
  navy: "bg-navy-50 text-navy-800 border border-navy-100",
  slate: "bg-slate-100 text-slate-700 border border-slate-200/80",
  amber: "bg-amber-50 text-amber-800 border border-amber-200/80",
  outline: "bg-transparent text-slate-600 border border-slate-200",
  white: "bg-white/15 text-white border border-white/20 backdrop-blur-sm",
};

export function Badge({ children, variant = "teal", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
