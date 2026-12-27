import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck2 } from "lucide-react";
import { PricingExplorer } from "@/components/pricing/pricing-explorer";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Medical Pricing",
  description:
    "Explore transparent illustrative INR pricing for consultations, diagnostic tests, imaging, and preventive health packages at MediCore Demo Hospital.",
};

export default function PricingPage() {
  return (
    <div className="bg-surface-subtle/50 flex-1">
      <PageHeader
        breadcrumb="Medical Pricing"
        eyebrow="Transparent Tariffs"
        title="Clear, upfront illustrative medical pricing"
        description="Browse sample OPD consultation fees, laboratory investigations, radiology tariffs, and bundled preventive checkups. All amounts shown are illustrative INR placeholders."
        badgeText="Illustrative Tariffs"
        actions={
          <Link
            href="/appointments"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors"
          >
            <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
            Plan a Visit
          </Link>
        }
      />
      <PricingExplorer />
    </div>
  );
}
