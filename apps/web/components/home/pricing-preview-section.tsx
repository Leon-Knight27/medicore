import Link from "next/link";
import { ArrowRight, Check, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn, formatCurrency } from "@/lib/format";
import { HEALTH_PACKAGES, PRICING_ITEMS } from "@/lib/hospital-data";

export function PricingPreviewSection() {
  const sampleItems = [
    PRICING_ITEMS.find((i) => i.code === "OPD-GEN"),
    PRICING_ITEMS.find((i) => i.code === "OPD-CRD"),
    PRICING_ITEMS.find((i) => i.code === "LAB-CBC"),
    PRICING_ITEMS.find((i) => i.code === "IMG-ECH"),
    PRICING_ITEMS.find((i) => i.code === "IMG-MRI"),
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-navy-600/25 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Transparent Pricing"
          title="Upfront illustrative tariffs with no surprises"
          description="Explore sample outpatient fees, diagnostic rates, and preventive packages. Authoritative server-side pricing arrives in the backend milestone."
          tone="dark"
          actionHref="/pricing"
          actionLabel="Full Price List"
        />

        {/* Preventive Packages */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {HEALTH_PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delayMs={idx * 70}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-3xl border p-7 transition-all duration-250",
                  pkg.featured
                    ? "border-teal-400/60 bg-gradient-to-b from-navy-800/95 to-navy-900 shadow-[0_24px_48px_-20px_rgba(20,163,168,0.28)]"
                    : "border-white/12 bg-white/[0.04] hover:border-white/25"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <Badge variant={pkg.featured ? "white" : "outline"} className={!pkg.featured ? "border-white/20 text-slate-300" : "bg-teal-500/25 border-teal-400/40 text-teal-200"}>
                    {pkg.featured ? "Most Popular" : `${pkg.testsCount} Parameters`}
                  </Badge>
                  <span className="text-xs text-slate-400">{pkg.durationHours}</span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-white">
                  {pkg.name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-300">{pkg.tagline}</p>

                <div className="mt-6 flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-bold text-white tabular-nums">
                    {formatCurrency(pkg.price)}
                  </span>
                  <span className="text-sm text-slate-400 line-through tabular-nums">
                    {formatCurrency(pkg.regularValue)}
                  </span>
                  <span className="text-xs text-teal-300">Illustrative</span>
                </div>

                <ul className="mt-6 flex-1 space-y-2.5 text-sm text-slate-200">
                  {pkg.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/appointments?package=${pkg.slug}`}
                  className={cn(
                    "mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200",
                    pkg.featured
                      ? "bg-teal-500 text-navy-950 hover:bg-teal-400"
                      : "border border-white/20 bg-white/5 text-white hover:bg-white/15"
                  )}
                >
                  Preview Package Booking
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Sample Tariff Strip */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-6 py-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Quick Sample Tariff Snapshot (INR · Illustrative)
            </h3>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
              <Info className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
              Not a final bill or online payment quote
            </span>
          </div>
          <div className="divide-y divide-white/8">
            {sampleItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-2 px-6 py-3.5 text-sm sm:flex-row sm:items-center"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-teal-300">
                    {item.code}
                  </span>
                  <span className="font-medium text-white">{item.name}</span>
                  <span className="text-xs text-slate-400">
                    · {item.department}
                  </span>
                </div>
                <span className="font-display text-base font-bold text-teal-300 tabular-nums">
                  {formatCurrency(item.price)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
