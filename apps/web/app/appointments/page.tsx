import { Suspense } from "react";
import type { Metadata } from "next";
import { AppointmentBookingForm } from "@/components/appointments/appointment-booking-form";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Appointment Booking Preview",
  description:
    "Preview the 3-step appointment booking experience at MediCore Demo Hospital. Frontend only — no backend booking or payment occurs.",
};

export default function AppointmentsPage() {
  return (
    <div className="bg-surface-subtle/50 flex-1">
      <PageHeader
        breadcrumb="Appointment Booking"
        eyebrow="Schedule a Visit"
        title="Plan your outpatient appointment"
        description="Explore our guided 3-step booking flow with illustrative fee previews and sample time slots. This milestone is frontend-only and does not submit real requests or collect payments."
        badgeText="Frontend Preview Only"
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="h-96 animate-pulse rounded-3xl bg-slate-100" />
          </div>
        }
      >
        <AppointmentBookingForm />
      </Suspense>
    </div>
  );
}
