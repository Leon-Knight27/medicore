import Link from "next/link";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { DEPARTMENTS, HOSPITAL_PROFILE } from "@/lib/hospital-data";

export function Footer() {
  const year = 2026;

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800/80">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex">
              <BrandLogo variant="dark" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {HOSPITAL_PROFILE.description}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-teal-500/25 bg-teal-500/10 px-3.5 py-2 text-xs font-medium text-teal-200">
              <ShieldCheck className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
              <span>Tenant ID: {HOSPITAL_PROFILE.tenantId} (Demo)</span>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Hospital
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/", label: "Homepage" },
                { href: "/services", label: "Services Catalogue" },
                { href: "/pricing", label: "Medical Pricing" },
                { href: "/doctors", label: "Doctors Directory" },
                { href: "/appointments", label: "Book Appointment" },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Departments */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Departments
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {DEPARTMENTS.slice(0, 6).map((dept) => (
                <li key={dept.id}>
                  <Link
                    href={`/services?department=${dept.id}`}
                    className="text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {dept.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Contact & Portal
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>
                  {HOSPITAL_PROFILE.addressLine1}, {HOSPITAL_PROFILE.cityRegion}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span className="tabular-nums">{HOSPITAL_PROFILE.appointmentPhone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{HOSPITAL_PROFILE.email}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
                <span>{HOSPITAL_PROFILE.emergencyHours}</span>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/login"
                className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                Patient Login
              </Link>
              <Link
                href="/register"
                className="rounded-lg border border-teal-400/30 bg-teal-500/15 px-3 py-1.5 text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-500/25"
              >
                Register Preview
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer strip */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-xs leading-relaxed text-slate-400">
          <strong className="font-semibold text-slate-200">
            Important Frontend Milestone Notice:
          </strong>{" "}
          MediCore Demo Hospital is a fictional hospital created to showcase the
          MediCore SaaS frontend. All doctor names, addresses, schedules, and
          INR fees are illustrative only. Appointment forms, patient login, and
          registration are UI previews not connected to a live backend or
          payment gateway. Please do not enter real patient or payment data.
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {year} MediCore SaaS Platform · Demo Tenant Preview</p>
          <p>White · Navy Blue · Teal Healthcare Design System</p>
        </div>
      </div>
    </footer>
  );
}
