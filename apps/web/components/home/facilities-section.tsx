import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { FacilityIcon } from "@/components/ui/icon-map";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { FACILITIES } from "@/lib/hospital-data";

export function FacilitiesSection() {
  return (
    <section id="facilities" className="bg-surface-subtle py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Hospital Facilities"
              title="Calm architecture engineered for patient comfort"
              description="Every wing at MediCore Demo Hospital is designed around daylight, clear wayfinding, accessible mobility, and seamless diagnostic flow."
            />
            <ul className="mt-7 space-y-3 text-sm text-slate-700">
              {[
                "Step-free accessible entrances, wide corridors, and elevator access across all wings",
                "Dedicated diagnostics lounge separating fasting blood draws from walk-in traffic",
                "Acoustic privacy inside consultation suites and family briefing rooms",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] border border-white bg-navy-900 shadow-[0_24px_48px_-22px_rgba(8,24,43,0.28)] ring-1 ring-slate-200/80">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/hospital-corridor.jpg"
                    alt="Modern diagnostic corridor with white glass walls, navy frames, and soft teal recessed lighting"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl bg-navy-950/85 px-4 py-3 text-xs text-white backdrop-blur-md">
                  <span className="font-semibold">
                    Central Diagnostics & Outpatient Wing
                  </span>
                  <span className="text-teal-300 font-medium">
                    Illustrative Campus Concept
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FACILITIES.map((facility, idx) => (
            <Reveal key={facility.id} delayMs={idx * 50}>
              <div className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 transition-all duration-200 hover:border-teal-300 hover:shadow-[0_14px_30px_-16px_rgba(12,35,64,0.12)]">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                    <FacilityIcon name={facility.iconName} className="h-5.5 w-5.5" />
                  </span>
                  <span className="rounded-full bg-navy-50 px-2.5 py-1 text-[11px] font-semibold text-navy-800">
                    {facility.metric}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-navy-900">
                  {facility.title}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-teal-700">
                  {facility.subtitle}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {facility.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
