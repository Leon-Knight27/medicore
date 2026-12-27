"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CalendarCheck2,
  CalendarDays,
  Globe,
  RotateCcw,
  Search,
  Star,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DemoNotice } from "@/components/ui/demo-notice";
import { DoctorAvatar } from "@/components/ui/doctor-avatar";
import { cn, formatCurrency } from "@/lib/format";
import { DEPARTMENTS, DOCTORS } from "@/lib/hospital-data";
import type { DepartmentId, Doctor } from "@/lib/types";

type AvailabilityFilter = "All" | Doctor["availabilityStatus"];

const AVAILABILITY_OPTIONS: AvailabilityFilter[] = [
  "All",
  "Available Today",
  "Next Slot Tomorrow",
  "This Week",
];

export function DoctorsDirectory() {
  const [query, setQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState<"all" | DepartmentId>("all");
  const [availability, setAvailability] = useState<AvailabilityFilter>("All");
  const [activeDoctor, setActiveDoctor] = useState<Doctor | null>(null);

  useEffect(() => {
    if (!activeDoctor) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveDoctor(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeDoctor]);

  const filteredDoctors = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCTORS.filter((doc) => {
      if (selectedDept !== "all" && doc.departmentId !== selectedDept) {
        return false;
      }
      if (availability !== "All" && doc.availabilityStatus !== availability) {
        return false;
      }
      if (!q) return true;
      return (
        doc.name.toLowerCase().includes(q) ||
        doc.departmentName.toLowerCase().includes(q) ||
        doc.title.toLowerCase().includes(q) ||
        doc.focusAreas.some((f) => f.toLowerCase().includes(q)) ||
        doc.languages.some((l) => l.toLowerCase().includes(q))
      );
    });
  }, [query, selectedDept, availability]);

  const hasFilters =
    query.trim() !== "" || selectedDept !== "all" || availability !== "All";

  const resetFilters = () => {
    setQuery("");
    setSelectedDept("all");
    setAvailability("All");
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <DemoNotice
        title="Fictional Clinician Directory"
        description="Every specialist profile, qualification, language, rating, and consultation slot displayed here is fictional placeholder data created for the MediCore Demo Hospital frontend."
        className="mb-8"
      />

      {/* Filter Bar */}
      <div className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <label htmlFor="doctors-search" className="sr-only">
              Search doctors
            </label>
            <input
              id="doctors-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by doctor name, specialty, focus area, language..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-10 pr-4 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <div className="lg:col-span-4">
            <label htmlFor="doctors-department" className="sr-only">
              Filter by department
            </label>
            <select
              id="doctors-department"
              value={selectedDept}
              onChange={(e) =>
                setSelectedDept(e.target.value as "all" | DepartmentId)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            >
              <option value="all">All Specialties ({DEPARTMENTS.length})</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept.id} value={dept.id}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-3">
            <label htmlFor="doctors-availability" className="sr-only">
              Filter by availability
            </label>
            <select
              id="doctors-availability"
              value={availability}
              onChange={(e) =>
                setAvailability(e.target.value as AvailabilityFilter)
              }
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            >
              {AVAILABILITY_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt === "All" ? "Any Sample Availability" : opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
          <span>
            Showing{" "}
            <strong className="font-semibold text-navy-900 tabular-nums">
              {filteredDoctors.length}
            </strong>{" "}
            of {DOCTORS.length} fictional consultants
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-teal-700 hover:text-navy-900"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Cards */}
      {filteredDoctors.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 px-6 py-16 text-center">
          <p className="font-display text-lg font-bold text-navy-900">
            No specialists match your search
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Adjust your specialty or availability filter to view all demo doctors.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredDoctors.map((doctor) => (
            <article
              key={doctor.id}
              className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_1px_2px_rgba(12,35,64,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-[0_20px_38px_-18px_rgba(12,35,64,0.14)] sm:p-7"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <DoctorAvatar
                  initials={doctor.initials}
                  tone={doctor.avatarTone}
                  size="lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-xl font-bold text-navy-900">
                      {doctor.name}
                    </h2>
                    <Badge
                      variant={
                        doctor.availabilityStatus === "Available Today"
                          ? "teal"
                          : doctor.availabilityStatus === "Next Slot Tomorrow"
                            ? "navy"
                            : "slate"
                      }
                    >
                      {doctor.availabilityStatus}
                    </Badge>
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-teal-700">
                    {doctor.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {doctor.qualifications}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 font-semibold text-navy-900 tabular-nums">
                      <Star
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                      {doctor.rating.toFixed(1)} ({doctor.reviewsCount})
                    </span>
                    <span className="tabular-nums">
                      {doctor.experienceYears} years experience
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Globe className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
                      {doctor.languages.join(", ")}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
                {doctor.bio}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {doctor.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-lg bg-navy-50 px-2.5 py-1 text-xs font-medium text-navy-800"
                  >
                    {area}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs text-slate-500">
                    Illustrative OPD Fee{" "}
                    <span className="font-display text-base font-bold text-navy-900 tabular-nums">
                      {formatCurrency(doctor.consultationFee)}
                    </span>
                  </p>
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-teal-700">
                    <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                    Next sample slot: {doctor.nextAvailableLabel}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveDoctor(doctor)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-teal-400 hover:bg-teal-50/50"
                  >
                    View Profile
                  </button>
                  <Link
                    href={`/appointments?doctor=${doctor.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
                  >
                    <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                    Book Slot
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Accessible Profile Modal */}
      {activeDoctor && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doctor-modal-title"
          onClick={() => setActiveDoctor(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveDoctor(null)}
              aria-label="Close doctor profile"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-navy-900"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <div className="flex items-start gap-4 pr-8">
              <DoctorAvatar
                initials={activeDoctor.initials}
                tone={activeDoctor.avatarTone}
                size="lg"
              />
              <div>
                <h3
                  id="doctor-modal-title"
                  className="font-display text-2xl font-bold text-navy-900"
                >
                  {activeDoctor.name}
                </h3>
                <p className="mt-0.5 text-sm font-semibold text-teal-700">
                  {activeDoctor.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {activeDoctor.qualifications}
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-navy-50/70 p-3">
                <p className="text-[11px] font-medium text-slate-500">OPD Fee</p>
                <p className="font-display text-base font-bold text-navy-900 tabular-nums">
                  {formatCurrency(activeDoctor.consultationFee)}
                </p>
              </div>
              <div className="rounded-xl bg-navy-50/70 p-3">
                <p className="text-[11px] font-medium text-slate-500">Follow-up</p>
                <p className="font-display text-base font-bold text-navy-900 tabular-nums">
                  {formatCurrency(activeDoctor.followUpFee)}
                </p>
              </div>
              <div className="rounded-xl bg-teal-50/80 p-3 col-span-2 sm:col-span-1">
                <p className="text-[11px] font-medium text-teal-800">Experience</p>
                <p className="font-display text-base font-bold text-teal-900 tabular-nums">
                  {activeDoctor.experienceYears} yrs
                </p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600">
              {activeDoctor.bio}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Sample OPD Days
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => {
                  const available = activeDoctor.availableDays.includes(day);
                  return (
                    <span
                      key={day}
                      className={cn(
                        "rounded-lg px-3 py-1.5 text-xs font-semibold",
                        available
                          ? "bg-teal-50 text-teal-800 ring-1 ring-teal-200"
                          : "bg-slate-50 text-slate-400"
                      )}
                    >
                      {day}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Illustrative Time Slots
              </h4>
              <div className="mt-2 flex flex-wrap gap-2">
                {activeDoctor.slots.map((slot) => (
                  <span
                    key={slot}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 tabular-nums"
                  >
                    {slot}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-5 text-xs text-slate-400">
              Fictional specialist profile. Fees and schedules are illustrative
              placeholders only.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setActiveDoctor(null)}
                className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
              >
                Close
              </button>
              <Link
                href={`/appointments?doctor=${activeDoctor.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
              >
                <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                Continue to Booking Preview
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
