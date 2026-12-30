import { Suspense } from "react";
import type { Metadata } from "next";
import { AppointmentBookingForm } from "@/components/appointments/appointment-booking-form";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Appointment Booking",
  description:
    "Book an outpatient appointment or preventive health package at MediCore Demo Hospital with live slot availability backed by Cloudflare D1.",
};

export default function AppointmentsPage() {
  return (
    <div className="bg-surface-subtle/50 flex-1">
      <PageHeader
        breadcrumb="Appointment Booking"
        eyebrow="Schedule a Visit"
        title="Plan your outpatient appointment"
        description="Book with live slot availability and server-computed illustrative fees stored in Cloudflare D1. Use fictional details only — no online payment is collected."
        badgeText="Demo Booking"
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
