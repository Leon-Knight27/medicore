import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface PageHeaderProps {
  breadcrumb: string;
  eyebrow: string;
  title: string;
  description: string;
  badgeText?: string;
  actions?: React.ReactNode;
}

export function PageHeader({
  breadcrumb,
  eyebrow,
  title,
  description,
  badgeText,
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-navy-50/90 via-white to-white">
      <div
        aria-hidden="true"
        className="bg-medical-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black_30%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-teal-100/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-teal-700 transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="text-navy-900">{breadcrumb}</span>
        </nav>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-teal-700">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" aria-hidden="true" />
                {eyebrow}
              </span>
              {badgeText && <Badge variant="amber">{badgeText}</Badge>}
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              {title}
            </h1>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-[17px]">
              {description}
            </p>
          </div>
          {actions && <div className="flex shrink-0 flex-wrap gap-3">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
