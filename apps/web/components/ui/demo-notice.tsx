import { Info, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/format";

interface DemoNoticeProps {
  title: string;
  description: string;
  tone?: "info" | "caution";
  className?: string;
}

export function DemoNotice({
  title,
  description,
  tone = "info",
  className,
}: DemoNoticeProps) {
  const isCaution = tone === "caution";
  const Icon = isCaution ? ShieldAlert : Info;

  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3.5 rounded-2xl border p-4 text-sm",
        isCaution
          ? "border-amber-200/90 bg-amber-50/80 text-amber-950"
          : "border-teal-200/80 bg-teal-50/70 text-navy-900",
        className
      )}
    >
      <span
        className={cn(
          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
          isCaution
            ? "bg-amber-100 text-amber-700"
            : "bg-white text-teal-700 shadow-xs ring-1 ring-teal-100"
        )}
      >
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      <div className="leading-relaxed">
        <p className="font-semibold">{title}</p>
        <p className={cn("mt-0.5", isCaution ? "text-amber-900/85" : "text-slate-600")}>
          {description}
        </p>
      </div>
    </div>
  );
}
