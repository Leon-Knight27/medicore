import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { QUICK_ACCESS_ITEMS, TRUST_STATS } from "@/lib/hospital-data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy-50/80 via-white to-white">
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="bg-medical-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_76%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[420px] w-[420px] rounded-full bg-teal-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-[340px] w-[340px] rounded-full bg-navy-200/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left editorial content */}
          <div className="lg:col-span-6">
            <div className="animate-fade-up">
              <Badge variant="teal" className="px-3.5 py-1.5 shadow-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                MediCore Demo Hospital · Fictional Pilot Tenant
              </Badge>
            </div>

            <h1 className="animate-fade-up-delay-1 mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-navy-900 sm:text-5xl lg:text-[56px]">
              Modern healthcare, built on{" "}
              <span className="bg-gradient-to-r from-navy-800 via-teal-600 to-teal-500 bg-clip-text text-transparent">
                trust & clarity.
              </span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Experience serene multi-specialty care with upfront illustrative
              pricing, easy specialist discovery, and seamless outpatient
              scheduling — powered by the MediCore Hospital Management SaaS
              frontend.
            </p>

            <div className="animate-fade-up-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/appointments"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-navy-900 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_28px_-12px_rgba(12,35,64,0.55)] transition-all duration-200 hover:bg-teal-700 hover:shadow-lg active:scale-[0.99]"
              >
                <CalendarCheck2 className="h-4.5 w-4.5" aria-hidden="true" />
                Book an Appointment
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/doctors"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 shadow-xs transition-all duration-200 hover:border-teal-400 hover:bg-teal-50/50"
              >
                <Stethoscope className="h-4 w-4 text-teal-600" aria-hidden="true" />
                Explore Doctors
              </Link>
            </div>

            <div className="animate-fade-up-delay-3 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-600">
              {[
                "Upfront illustrative fees",
                "8 specialty wings",
                "No real data or payments collected",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Right visual showcase */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-2xl">
              <div className="relative overflow-hidden rounded-[2rem] border border-white bg-navy-900 shadow-[0_28px_60px_-24px_rgba(8,24,43,0.3)] ring-1 ring-slate-200/80">
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src="/images/hero-atrium.jpg"
                    alt="Bright modern atrium lobby of MediCore Demo Hospital with marble floors, navy accents, and teal glass railings"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-tr from-navy-950/35 via-transparent to-teal-900/10"
                  />
                </div>
              </div>

              {/* Floating glass card: Next slot */}
              <div className="animate-float-slow absolute -bottom-5 left-3 hidden max-w-[260px] rounded-2xl border border-white/80 bg-white/95 p-4 shadow-[0_18px_40px_-16px_rgba(8,24,43,0.28)] backdrop-blur-md sm:block lg:-left-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-100">
                    <Clock3 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
                      Sample OPD Availability
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-navy-900">
                      Cardiology · Today, 4:30 PM
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Dr. Ananya Mehta (Fictional)
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating card: Transparent care */}
              <div className="animate-float-slower absolute -top-5 right-3 hidden rounded-2xl border border-white/80 bg-navy-900/95 px-4 py-3 text-white shadow-[0_18px_40px_-16px_rgba(8,24,43,0.35)] backdrop-blur-md sm:flex sm:items-center sm:gap-3 lg:-right-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-teal-500/20 text-teal-300 ring-1 ring-teal-400/30">
                  <ShieldCheck className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold leading-tight">
                    Transparent Tariffs
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    OPD visits from ₹750*
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick access strip */}
        <div className="mt-14 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {QUICK_ACCESS_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(12,35,64,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-[0_16px_32px_-16px_rgba(12,35,64,0.14)]"
            >
              <div>
                <h2 className="font-display text-[15px] font-bold text-navy-900 group-hover:text-teal-700 transition-colors">
                  {item.title}
                </h2>
                <p className="mt-1 text-sm text-slate-600">{item.description}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                {item.cta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        {/* Trust metrics strip */}
        <div className="mt-8 rounded-2xl border border-navy-100/80 bg-navy-50/60 px-6 py-6 sm:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display text-2xl font-bold tracking-tight text-navy-900 tabular-nums sm:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-sm font-semibold text-slate-800">
                  {stat.label}
                </span>
                <span className="mt-0.5 text-xs text-slate-500">{stat.note}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
