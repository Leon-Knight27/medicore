import Link from "next/link";
import { ArrowLeft, CalendarCheck2, Stethoscope } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center justify-center bg-surface-subtle/60 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-lg rounded-3xl border border-slate-200/80 bg-white p-8 text-center shadow-xs sm:p-10">
        <p className="inline-flex rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.16em] text-teal-700 ring-1 ring-teal-100">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy-900">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The link may be outdated or the page may have moved. You can head back
          to the homepage or jump directly to doctors and appointments.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/appointments"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:border-teal-400 hover:bg-teal-50/50 transition-colors"
          >
            <CalendarCheck2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
            Appointments
          </Link>
        </div>

        <Link
          href="/doctors"
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:underline"
        >
          <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
          Browse Doctors Directory
        </Link>
      </div>
    </section>
  );
}
