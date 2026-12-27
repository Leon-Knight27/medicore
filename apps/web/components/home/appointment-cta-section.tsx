import Link from "next/link";
import { ArrowRight, CalendarCheck2, FileSpreadsheet } from "lucide-react";

export function AppointmentCtaSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-navy-900 via-navy-800 to-teal-700 px-6 py-12 text-white shadow-[0_28px_60px_-24px_rgba(12,35,64,0.42)] sm:px-10 lg:px-14 lg:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-teal-400/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-teal-200">
                Frontend Appointment Flow Preview
              </span>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to preview your outpatient visit?
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-200">
                Walk through our 3-step appointment planner with live illustrative
                fee summaries and slot selection. No backend submission or payment
                is performed in this milestone.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col xl:flex-row">
              <Link
                href="/appointments"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-navy-900 shadow-lg transition-all duration-200 hover:bg-teal-50"
              >
                <CalendarCheck2 className="h-4.5 w-4.5 text-teal-700" aria-hidden="true" />
                Book Appointment
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:bg-white/20"
              >
                <FileSpreadsheet className="h-4 w-4 text-teal-200" aria-hidden="true" />
                Review Tariffs
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
