import { cn } from "@/lib/format";

interface BrandLogoProps {
  variant?: "light" | "dark";
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "light",
  showSubtitle = true,
  className,
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className={cn("inline-flex items-center gap-3 select-none", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-sm",
          isDark
            ? "bg-gradient-to-br from-teal-400 to-teal-600 text-navy-950"
            : "bg-gradient-to-br from-navy-900 via-navy-800 to-teal-600 text-white"
        )}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 3.5H14V10H20.5V14H14V20.5H10V14H3.5V10H10V3.5Z"
            fill="currentColor"
            fillOpacity="0.92"
          />
          <path
            d="M5 12H8.5L10.1 9.2L12.7 14.8L14.5 12H19"
            stroke={isDark ? "#08182b" : "#ffffff"}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[17px] font-bold tracking-tight",
            isDark ? "text-white" : "text-navy-900"
          )}
        >
          Medi<span className={isDark ? "text-teal-400" : "text-teal-600"}>Core</span>
        </span>
        {showSubtitle && (
          <span
            className={cn(
              "mt-1 text-[10.5px] font-medium uppercase tracking-[0.14em]",
              isDark ? "text-slate-300" : "text-slate-500"
            )}
          >
            Demo Hospital
          </span>
        )}
      </span>
    </div>
  );
}
