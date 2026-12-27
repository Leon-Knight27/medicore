import { cn } from "@/lib/format";
import type { Doctor } from "@/lib/types";

interface DoctorAvatarProps {
  initials: string;
  tone: Doctor["avatarTone"];
  size?: "sm" | "md" | "lg";
  className?: string;
}

const toneClasses: Record<Doctor["avatarTone"], string> = {
  navy: "from-navy-900 via-navy-800 to-navy-600 text-white",
  teal: "from-teal-700 via-teal-600 to-teal-400 text-white",
  blue: "from-navy-800 via-navy-700 to-teal-600 text-white",
  slate: "from-slate-800 via-navy-800 to-slate-600 text-white",
};

const sizeClasses: Record<NonNullable<DoctorAvatarProps["size"]>, string> = {
  sm: "h-11 w-11 text-sm rounded-xl",
  md: "h-16 w-16 text-lg rounded-2xl",
  lg: "h-20 w-20 text-2xl rounded-2xl",
};

export function DoctorAvatar({
  initials,
  tone,
  size = "md",
  className,
}: DoctorAvatarProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br font-display font-bold tracking-tight shadow-sm ring-2 ring-white",
        toneClasses[tone],
        sizeClasses[size],
        className
      )}
    >
      <span
        className="pointer-events-none absolute -top-4 -right-4 h-12 w-12 rounded-full bg-white/15 blur-xs"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute -bottom-3 -left-3 h-10 w-10 rounded-full bg-teal-300/20 blur-xs"
        aria-hidden="true"
      />
      <span className="relative z-10">{initials}</span>
    </div>
  );
}
