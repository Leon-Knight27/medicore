"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  FileText,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DemoNotice } from "@/components/ui/demo-notice";
import { cn, formatCurrency } from "@/lib/format";
import { DEPARTMENTS, MEDICAL_SERVICES } from "@/lib/hospital-data";
import type { DepartmentId, ServiceCategory } from "@/lib/types";

const CATEGORIES: Array<"All" | ServiceCategory> = [
  "All",
  "Consultation",
  "Diagnostics",
  "Imaging",
  "Day Care",
  "Preventive",
];

type SortMode = "popular" | "price-asc" | "price-desc" | "duration";

export function ServicesCatalogue() {
  const searchParams = useSearchParams();
  const initialDept = searchParams.get("department");
  const validInitialDept = DEPARTMENTS.some((d) => d.id === initialDept)
    ? (initialDept as DepartmentId)
    : "all";

  const [query, setQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState<"all" | DepartmentId>(
    validInitialDept
  );
  const [selectedCategory, setSelectedCategory] = useState<"All" | ServiceCategory>("All");
  const [sortBy, setSortBy] = useState<SortMode>("popular");
  const [expandedPrepId, setExpandedPrepId] = useState<string | null>(null);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = MEDICAL_SERVICES.filter((srv) => {
      if (selectedDepartment !== "all" && srv.departmentId !== selectedDepartment) {
        return false;
      }
      if (selectedCategory !== "All" && srv.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        srv.name.toLowerCase().includes(q) ||
        srv.departmentName.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "duration") return a.durationMinutes - b.durationMinutes;
      return Number(Boolean(b.popular)) - Number(Boolean(a.popular));
    });
  }, [query, selectedDepartment, selectedCategory, sortBy]);

  const hasActiveFilters =
    query.trim() !== "" || selectedDepartment !== "all" || selectedCategory !== "All";

  const resetFilters = () => {
    setQuery("");
    setSelectedDepartment("all");
    setSelectedCategory("All");
    setSortBy("popular");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <DemoNotice
        title="Illustrative Services Catalogue"
        description="All listed services, turnaround times, preparation notes, and INR fees are sample data for MediCore Demo Hospital. Actual service availability and pricing will be server-driven in the backend phase."
        className="mb-8"
      />

      {/* Search & Controls */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="services-search" className="sr-only">
              Search medical services
            </label>
            <input
              id="services-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search MRI, echo, cardiology, blood panel..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <div className="lg:col-span-4">
            <label htmlFor="services-department" className="sr-only">
              Filter by department
            </label>
            <select
              id="services-department"
              value={selectedDepartment}
              onChange={(e) =>
                setSelectedDepartment(e.target.value as "all" | DepartmentId)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            >
              <option value="all">All Departments ({DEPARTMENTS.length})</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="services-sort" className="sr-only">
              Sort services
            </label>
            <select
              id="services-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortMode)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            >
              <option value="popular">Sort: Popular first</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="duration">Duration: Shortest first</option>
            </select>
          </div>
        </div>

        {/* Category pills */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "rounded-full px-4 py-1.5 text-xs font-semibold transition-all",
                    active
                      ? "bg-navy-900 text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-600 hover:border-teal-400 hover:text-teal-700"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-navy-900 transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Count bar */}
      <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
        <p>
          Showing{" "}
          <span className="font-semibold text-navy-900 tabular-nums">
            {filteredServices.length}
          </span>{" "}
          of {MEDICAL_SERVICES.length} demo services
        </p>
        <Link
          href="/pricing"
          className="text-xs font-semibold text-teal-700 hover:underline"
        >
          Compare full tariff table →
        </Link>
      </div>

      {/* Results grid */}
      {filteredServices.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-16 text-center">
          <p className="font-display text-lg font-bold text-navy-900">
            No matching services found
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Try clearing your search term or selecting a different department.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Show All Services
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => {
            const prepOpen = expandedPrepId === service.id;
            return (
              <article
                key={service.id}
                className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(12,35,64,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-[0_18px_36px_-18px_rgba(12,35,64,0.14)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant="navy">{service.category}</Badge>
                    {service.popular && (
                      <Badge variant="teal" className="px-2.5">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Popular
                      </Badge>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="font-display text-lg font-bold text-navy-900 tabular-nums">
                      {formatCurrency(service.price)}
                    </p>
                    <p className="text-[10.5px] text-slate-400">
                      Illustrative
                    </p>
                  </div>
                </div>

                <h2 className="mt-4 font-display text-lg font-bold text-navy-900">
                  {service.name}
                </h2>
                <p className="mt-0.5 text-xs font-semibold text-teal-700">
                  {service.departmentName}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                    ~{service.durationMinutes} min
                  </span>
                  {service.reportTurnaround && (
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                      {service.reportTurnaround}
                    </span>
                  )}
                </div>

                {/* Expandable preparation note */}
                <div className="mt-4 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPrepId(prepOpen ? null : service.id)
                    }
                    aria-expanded={prepOpen}
                    className="flex w-full items-center justify-between text-xs font-semibold text-slate-600 hover:text-navy-900 transition-colors"
                  >
                    <span>Preparation notes</span>
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        prepOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {prepOpen && (
                    <p className="mt-2 rounded-xl bg-teal-50/70 p-3 text-xs leading-relaxed text-slate-700">
                      {service.preparation}
                    </p>
                  )}
                </div>

                <Link
                  href={`/appointments?service=${service.slug}`}
                  className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
                >
                  Book This Service
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
