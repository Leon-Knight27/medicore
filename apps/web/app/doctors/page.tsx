import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck2 } from "lucide-react";
import { DoctorsDirectory } from "@/components/doctors/doctors-directory";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Doctors Directory",
  description:
    "Discover fictional specialist doctors across eight medical departments at MediCore Demo Hospital.",
};

export default function DoctorsPage() {
  return (
    <div className="bg-surface-subtle/50 flex-1">
      <PageHeader
        breadcrumb="Doctors Directory"
        eyebrow="Clinical Team"
        title="Find a specialist for your care journey"
        description="Search our fictional consultant roster by department, availability, languages, and clinical focus. Select any doctor to preview their schedule and appointment flow."
        badgeText="Fictional Profiles"
        actions={
          <Link
            href="/appointments"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-teal-700 transition-colors"
          >
            <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
            Book Appointment
          </Link>
        }
      />
      <DoctorsDirectory />
    </div>
  );
}
