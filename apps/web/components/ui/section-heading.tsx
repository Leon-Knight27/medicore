import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/format";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  actionHref?: string;
  actionLabel?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  actionHref,
  actionLabel,
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        !isCenter && actionHref && "md:flex-row md:items-end md:justify-between",
        isCenter && "items-center text-center mx-auto max-w-2xl",
        className
      )}
    >
      <div className={cn("max-w-2xl", isCenter && "mx-auto")}>
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em]",
            isDark ? "text-teal-300" : "text-teal-700"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-1.5 w-1.5 rounded-full",
              isDark ? "bg-teal-400" : "bg-teal-500"
            )}
          />
          {eyebrow}
        </div>
        <h2
          className={cn(
            "font-display text-3xl font-bold tracking-tight sm:text-4xl",
            isDark ? "text-white" : "text-navy-900"
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-3.5 text-base leading-relaxed sm:text-[17px]",
              isDark ? "text-slate-300" : "text-slate-600"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {actionHref && actionLabel && !isCenter && (
        <Link
          href={actionHref}
          className={cn(
            "group inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200",
            isDark
              ? "border-white/20 text-white hover:bg-white/10"
              : "border-navy-100 bg-white text-navy-900 hover:border-teal-500 hover:text-teal-700 shadow-xs"
          )}
        >
          {actionLabel}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
