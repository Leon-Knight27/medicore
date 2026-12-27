import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DepartmentIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { DEPARTMENTS } from "@/lib/hospital-data";

export function DepartmentsSection() {
  return (
    <section id="departments" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Medical Departments"
          title="Coordinated care across eight core specialties"
          description="Each outpatient wing brings together fictional specialist teams, structured diagnostics, and calm recovery spaces."
          actionHref="/services"
          actionLabel="All Services"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENTS.map((dept, index) => (
            <Reveal key={dept.id} delayMs={index * 45}>
              <Link
                href={`/services?department=${dept.id}`}
                className="group flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-250 hover:-translate-y-1 hover:border-teal-300 hover:shadow-[0_18px_36px_-18px_rgba(12,35,64,0.16)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-800 transition-colors duration-200 group-hover:bg-teal-600 group-hover:text-white">
                    <DepartmentIcon name={dept.iconName} className="h-6 w-6" />
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/80 text-slate-400 transition-all duration-200 group-hover:border-teal-200 group-hover:bg-teal-50 group-hover:text-teal-700">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold tracking-tight text-navy-900 group-hover:text-teal-700 transition-colors">
                  {dept.shortName}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {dept.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="font-semibold text-teal-700">
                    {dept.highlight}
                  </span>
                  <span className="text-slate-500 tabular-nums">
                    {dept.specialistsCount} docs
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
