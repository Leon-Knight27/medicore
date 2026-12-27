"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DemoNotice } from "@/components/ui/demo-notice";
import { cn, formatCurrency } from "@/lib/format";
import {
  HEALTH_PACKAGES,
  PRICING_FAQS,
  PRICING_ITEMS,
} from "@/lib/hospital-data";
import type { PricingCategory } from "@/lib/types";

const PRICING_TABS: Array<"All" | PricingCategory> = [
  "All",
  "Consultations",
  "Lab & Pathology",
  "Imaging & Radiology",
  "Day-Care Procedures",
];

export function PricingExplorer() {
  const [activeCategory, setActiveCategory] = useState<"All" | PricingCategory>("All");
  const [query, setQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string | null>(PRICING_FAQS[0]?.id ?? null);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRICING_ITEMS.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <DemoNotice
        tone="caution"
        title="Illustrative Pricing Only — Not a Billing Quote or Payment Page"
        description="Every INR tariff below is fictional placeholder data for frontend demonstration. MediCore never trusts client-submitted prices: in production, final tariffs, taxes, and Razorpay payment orders are computed and verified exclusively on the backend server."
        className="mb-10"
      />

      {/* Preventive Health Packages */}
      <section aria-labelledby="packages-heading">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="packages-heading"
              className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl"
            >
              Preventive Health Checkup Packages
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Bundled illustrative screening panels designed for clarity and ease.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Sample INR bundles
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {HEALTH_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={cn(
                "flex h-full flex-col rounded-3xl border p-7 transition-all duration-200",
                pkg.featured
                  ? "border-teal-500 bg-navy-900 text-white shadow-[0_24px_50px_-22px_rgba(12,35,64,0.45)]"
                  : "border-slate-200/80 bg-white text-navy-900 shadow-xs hover:border-teal-300"
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <Badge
                  variant={pkg.featured ? "white" : "teal"}
                  className={pkg.featured ? "bg-teal-500/25 border-teal-400/40 text-teal-200" : ""}
                >
                  {pkg.featured ? "Recommended Bundle" : `${pkg.testsCount} Parameters`}
                </Badge>
                <span
                  className={cn(
                    "text-xs font-medium",
                    pkg.featured ? "text-slate-300" : "text-slate-500"
                  )}
                >
                  {pkg.durationHours}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold">{pkg.name}</h3>
              <p
                className={cn(
                  "mt-1.5 text-sm",
                  pkg.featured ? "text-slate-300" : "text-slate-600"
                )}
              >
                {pkg.tagline}
              </p>

              <div className="mt-5 flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold tabular-nums">
                  {formatCurrency(pkg.price)}
                </span>
                <span
                  className={cn(
                    "text-sm line-through tabular-nums",
                    pkg.featured ? "text-slate-400" : "text-slate-400"
                  )}
                >
                  {formatCurrency(pkg.regularValue)}
                </span>
              </div>
              <p
                className={cn(
                  "mt-1 text-xs",
                  pkg.featured ? "text-teal-300" : "text-teal-700"
                )}
              >
                {pkg.recommendedFor} · Illustrative rate
              </p>

              <ul
                className={cn(
                  "mt-6 flex-1 space-y-2.5 border-t pt-5 text-sm",
                  pkg.featured
                    ? "border-white/15 text-slate-200"
                    : "border-slate-100 text-slate-700"
                )}
              >
                {pkg.highlights.map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        pkg.featured ? "text-teal-400" : "text-teal-600"
                      )}
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/appointments?package=${pkg.slug}`}
                className={cn(
                  "mt-7 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors",
                  pkg.featured
                    ? "bg-teal-400 text-navy-950 hover:bg-teal-300"
                    : "bg-navy-900 text-white hover:bg-teal-700"
                )}
              >
                Preview Package Booking
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* Itemized Tariff Directory */}
      <section aria-labelledby="tariff-heading" className="mt-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="tariff-heading"
              className="font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl"
            >
              Itemized Illustrative Tariff Directory
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Filter by care category or search by test name, department, or code.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="pricing-search" className="sr-only">
              Search tariff items
            </label>
            <input
              id="pricing-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search MRI, CBC, Cardiology..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Pricing categories">
          {PRICING_TABS.map((tab) => {
            const active = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(tab)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                  active
                    ? "bg-navy-900 text-white shadow-xs"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-teal-400 hover:text-teal-700"
                )}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Table */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-navy-50/70 text-[11px] font-bold uppercase tracking-wider text-navy-900">
                  <th scope="col" className="px-6 py-4">Code</th>
                  <th scope="col" className="px-6 py-4">Service / Investigation</th>
                  <th scope="col" className="px-6 py-4">Department</th>
                  <th scope="col" className="px-6 py-4">Turnaround</th>
                  <th scope="col" className="px-6 py-4 text-right">Illustrative Fee</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-slate-500">
                      No sample tariffs match your current search.
                    </td>
                  </tr>
                ) : (
                  filteredItems.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-teal-50/35"
                    >
                      <td className="whitespace-nowrap px-6 py-4">
                        <span className="rounded-md bg-navy-50 px-2.5 py-1 font-mono text-xs font-semibold text-navy-800">
                          {item.code}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-semibold text-navy-900">{item.name}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{item.notes}</p>
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                        {item.department}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-xs font-medium text-teal-700">
                        {item.turnaround}
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-right font-display text-base font-bold text-navy-900 tabular-nums">
                        {formatCurrency(item.price)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-3.5 text-xs text-slate-500">
            <span>Showing {filteredItems.length} illustrative tariff items (INR)</span>
            <Link
              href="/appointments"
              className="font-semibold text-teal-700 hover:text-navy-900"
            >
              Proceed to Appointment Preview →
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section aria-labelledby="pricing-faq-heading" className="mt-16">
        <div className="mx-auto max-w-3xl">
          <h2
            id="pricing-faq-heading"
            className="text-center font-display text-2xl font-bold tracking-tight text-navy-900 sm:text-3xl"
          >
            Pricing & Demo Billing FAQs
          </h2>
          <div className="mt-8 space-y-3">
            {PRICING_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left text-sm font-semibold text-navy-900 hover:bg-slate-50/60 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "h-4.5 w-4.5 shrink-0 text-teal-600 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
