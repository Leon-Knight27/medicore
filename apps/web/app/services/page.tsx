import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck2 } from "lucide-react";
import { ServicesCatalogue } from "@/components/services/services-catalogue";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Services Catalogue",
  description:
    "Browse outpatient consultations, diagnostics, imaging, and preventive medical services at MediCore Demo Hospital.",
};

export default function ServicesPage() {
  return (
    <div className="bg-surface-subtle/50 flex-1">
      <PageHeader
        breadcrumb="Services Catalogue"
        eyebrow="Clinical Services"
        title="Comprehensive outpatient & diagnostic services"
        description="Search and filter across all eight MediCore Demo Hospital wings. Review preparation guidance, duration estimates, and sample fees before previewing a booking."
        badgeText="Demo Catalogue"
        actions={
          <Link
            href="/appointments"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors"
          >
            <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
            Book Preview
          </Link>
        }
      />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="h-32 animate-pulse rounded-3xl bg-slate-100" />
            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-64 animate-pulse rounded-2xl bg-slate-100" />
              ))}
            </div>
          </div>
        }
      >
        <ServicesCatalogue />
      </Suspense>
    </div>
  );
}
