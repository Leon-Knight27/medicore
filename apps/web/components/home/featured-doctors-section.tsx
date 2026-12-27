import Link from "next/link";
import { CalendarDays, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DoctorAvatar } from "@/components/ui/doctor-avatar";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatCurrency } from "@/lib/format";
import { DOCTORS } from "@/lib/hospital-data";

export function FeaturedDoctorsSection() {
  const featured = DOCTORS.filter((d) => d.featured);

  return (
    <section className="bg-surface-subtle py-20 lg:py-24 border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Specialists"
          title="Meet our fictional clinical leads"
          description="Illustrative physician profiles showcasing specialist availability, credentials, and upfront sample OPD fees."
          actionHref="/doctors"
          actionLabel="View Full Directory"
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((doctor, index) => (
            <Reveal key={doctor.id} delayMs={index * 60}>
              <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(12,35,64,0.03)] transition-all duration-250 hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_20px_38px_-18px_rgba(12,35,64,0.16)]">
                <div className="flex items-start justify-between gap-3">
                  <DoctorAvatar initials={doctor.initials} tone={doctor.avatarTone} />
                  <Badge
                    variant={
                      doctor.availabilityStatus === "Available Today"
                        ? "teal"
                        : "navy"
                    }
                    className="text-[11px] px-2.5 py-0.5"
                  >
                    {doctor.availabilityStatus === "Available Today"
                      ? "Available"
                      : "Next Slot"}
                  </Badge>
                </div>

                <div className="mt-5 flex-1">
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    {doctor.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-teal-700">
                    {doctor.departmentName}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-500">
                    {doctor.qualifications}
                  </p>

                  <div className="mt-4 flex items-center gap-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 font-semibold text-navy-900 tabular-nums">
                      <Star
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                      {doctor.rating.toFixed(1)}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="tabular-nums">
                      {doctor.experienceYears} yrs exp.
                    </span>
                  </div>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500">Illustrative OPD</span>
                    <span className="font-display text-sm font-bold text-navy-900 tabular-nums">
                      {formatCurrency(doctor.consultationFee)}
                    </span>
                  </div>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-slate-600">
                    <CalendarDays className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                    {doctor.nextAvailableLabel}
                  </p>

                  <Link
                    href={`/appointments?doctor=${doctor.slug}`}
                    className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-navy-50 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors duration-200 hover:bg-navy-900 hover:text-white"
                  >
                    Book Preview Slot
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-500">
          * All doctor names, qualifications, ratings, and availability slots are
          fictional placeholders for demonstration only.
        </p>
      </div>
    </section>
  );
}
