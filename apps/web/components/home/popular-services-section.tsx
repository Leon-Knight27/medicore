import Link from "next/link";
import { ArrowRight, Clock, FileText } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { formatCurrency } from "@/lib/format";
import { MEDICAL_SERVICES } from "@/lib/hospital-data";

export function PopularServicesSection() {
  const popular = MEDICAL_SERVICES.filter((s) => s.popular).slice(0, 6);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Popular Services"
          title="Most requested consultations & diagnostics"
          description="Clear duration estimates, preparation guidance, and illustrative tariffs before you walk through the door."
          actionHref="/services"
          actionLabel="Browse Catalogue"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {popular.map((service, index) => (
            <Reveal key={service.id} delayMs={index * 50}>
              <article className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-250 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-[0_18px_36px_-18px_rgba(12,35,64,0.14)]">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="navy">{service.category}</Badge>
                  <span className="font-display text-lg font-bold text-navy-900 tabular-nums">
                    {formatCurrency(service.price)}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-navy-900 group-hover:text-teal-700 transition-colors">
                  {service.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-teal-700">
                  {service.departmentName}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                    ~{service.durationMinutes} mins
                  </span>
                  {service.reportTurnaround && (
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                      {service.reportTurnaround}
                    </span>
                  )}
                </div>

                <Link
                  href={`/appointments?service=${service.slug}`}
                  className="mt-4 inline-flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 py-2.5 text-sm font-semibold text-navy-900 transition-all hover:border-teal-500 hover:bg-teal-50 hover:text-teal-800"
                >
                  <span>Select for Appointment</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
