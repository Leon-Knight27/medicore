import Link from "next/link";
import { Clock, Mail, MapPin, Navigation, PhoneCall } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { HOSPITAL_PROFILE } from "@/lib/hospital-data";

export function ContactSection() {
  return (
    <section id="contact" className="bg-white pb-20 pt-8 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Campus"
          title="Visit MediCore Demo Hospital"
          description="All contact details and location markers below are fictional placeholders for the MediCore frontend demo."
        />

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact details */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200/80 bg-surface-subtle p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-navy-900">
                Fictional Campus Address
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {HOSPITAL_PROFILE.addressLine1}
                <br />
                {HOSPITAL_PROFILE.addressLine2}
                <br />
                {HOSPITAL_PROFILE.cityRegion}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-surface-subtle p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-600 text-white">
                <PhoneCall className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-navy-900">
                Demo Helpdesk Numbers
              </h3>
              <div className="mt-1.5 space-y-1 text-sm text-slate-600">
                <p>
                  Emergency:{" "}
                  <span className="font-semibold text-navy-900 tabular-nums">
                    {HOSPITAL_PROFILE.emergencyPhone}
                  </span>
                </p>
                <p>
                  Appointments:{" "}
                  <span className="font-semibold text-navy-900 tabular-nums">
                    {HOSPITAL_PROFILE.appointmentPhone}
                  </span>
                </p>
                <p className="text-xs text-slate-500 pt-1">
                  Illustrative placeholder numbers
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-surface-subtle p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-100 text-navy-800">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-navy-900">
                Operating Hours
              </h3>
              <ul className="mt-1.5 space-y-1.5 text-sm text-slate-600">
                <li>
                  <strong className="font-medium text-navy-900">OPD:</strong>{" "}
                  {HOSPITAL_PROFILE.opdHours}
                </li>
                <li>
                  <strong className="font-medium text-navy-900">Diagnostics:</strong>{" "}
                  {HOSPITAL_PROFILE.diagnosticsHours}
                </li>
                <li>
                  <strong className="font-medium text-teal-700">Emergency:</strong>{" "}
                  {HOSPITAL_PROFILE.emergencyHours}
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-surface-subtle p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-navy-900">
                Patient Desk & Portal
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                {HOSPITAL_PROFILE.email}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href="/login"
                  className="rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-teal-700 transition-colors"
                >
                  Patient Login
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-navy-900 hover:border-teal-400 transition-colors"
                >
                  Register Preview
                </Link>
              </div>
            </div>
          </div>

          {/* Stylized campus schematic card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-navy-100 bg-gradient-to-br from-navy-50 via-white to-teal-50/60 p-7 lg:col-span-5">
            <div
              aria-hidden="true"
              className="bg-medical-grid pointer-events-none absolute inset-0 opacity-80"
            />
            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-900 shadow-xs ring-1 ring-slate-200/80">
                <Navigation className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                Campus Wing Wayfinding (Demo)
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { wing: "Wing A", label: "Cardiology, Ortho & OPD" },
                  { wing: "Wing B", label: "Neurology & Dermatology" },
                  { wing: "Wing C", label: "Pediatrics & Women's Care" },
                  { wing: "Central Atrium", label: "24/7 Diagnostics & Pharmacy" },
                ].map((zone) => (
                  <div
                    key={zone.wing}
                    className="rounded-2xl border border-white bg-white/90 p-4 shadow-xs backdrop-blur-xs"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                      {zone.wing}
                    </p>
                    <p className="mt-1 text-xs font-medium leading-snug text-navy-900">
                      {zone.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-6 rounded-2xl bg-navy-900 p-4 text-xs text-slate-200">
              <p className="font-semibold text-white">
                Simulated Multi-Tenant Architecture Note
              </p>
              <p className="mt-1 leading-relaxed text-slate-300">
                In the full MediCore SaaS platform, each hospital tenant
                receives its own branded address, wings, pricing tariff, and
                doctor schedules.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
