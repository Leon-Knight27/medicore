"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Info,
  Loader2,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { DemoNotice } from "@/components/ui/demo-notice";
import { DoctorAvatar } from "@/components/ui/doctor-avatar";
import {
  cn,
  formatCurrency,
  formatDisplayDate,
  getTodayIsoDate,
  getTomorrowIsoDate,
} from "@/lib/format";
import {
  DEPARTMENTS,
  DOCTORS,
  HEALTH_PACKAGES,
  MEDICAL_SERVICES,
} from "@/lib/hospital-data";
import type { DepartmentId } from "@/lib/types";

type VisitType = "in-person" | "follow-up" | "package";

interface BookingFormState {
  visitType: VisitType;
  departmentId: DepartmentId;
  serviceId: string;
  packageId: string;
  doctorId: string;
  preferredDate: string;
  preferredSlot: string;
  patientName: string;
  patientEmail: string;
  patientPhone: string;
  patientAge: string;
  notes: string;
  acknowledgedDemo: boolean;
}

const PACKAGE_SLOTS = [
  "07:30 AM",
  "08:00 AM",
  "08:30 AM",
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
];

interface ConfirmedBooking {
  id: string;
  referenceCode: string;
  visitType: VisitType;
  doctorId: string | null;
  date: string;
  slot: string;
  feePaise: number;
  status: string;
}

const STEPS = [
  { id: 1, title: "Care Selection", icon: Stethoscope },
  { id: 2, title: "Doctor & Slot", icon: Calendar },
  { id: 3, title: "Patient Details", icon: UserRound },
] as const;

export function AppointmentBookingForm() {
  const searchParams = useSearchParams();
  const initialDoctorSlug = searchParams.get("doctor");
  const initialServiceSlug = searchParams.get("service");
  const initialPackageSlug = searchParams.get("package");
  const initialDeptParam = searchParams.get("department");

  const matchedPackage = HEALTH_PACKAGES.find((p) => p.slug === initialPackageSlug);
  const matchedService = MEDICAL_SERVICES.find((s) => s.slug === initialServiceSlug);
  const matchedDoctor = DOCTORS.find((d) => d.slug === initialDoctorSlug);

  const startingDept: DepartmentId =
    matchedDoctor?.departmentId ??
    matchedService?.departmentId ??
    (DEPARTMENTS.some((d) => d.id === initialDeptParam)
      ? (initialDeptParam as DepartmentId)
      : "cardiology");

  const startingDoctor =
    matchedDoctor ??
    DOCTORS.find((d) => d.departmentId === startingDept) ??
    DOCTORS[0];

  const startingService =
    matchedService ??
    MEDICAL_SERVICES.find((s) => s.departmentId === startingDept) ??
    MEDICAL_SERVICES[0];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<BookingFormState>({
    visitType: matchedPackage ? "package" : "in-person",
    departmentId: startingDept,
    serviceId: startingService.id,
    packageId: matchedPackage?.id ?? HEALTH_PACKAGES[1].id,
    doctorId: startingDoctor.id,
    preferredDate: getTomorrowIsoDate(),
    preferredSlot: matchedPackage ? PACKAGE_SLOTS[0] : startingDoctor.slots[0],
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    patientAge: "",
    notes: "",
    acknowledgedDemo: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  const selectedDept = useMemo(
    () => DEPARTMENTS.find((d) => d.id === form.departmentId) ?? DEPARTMENTS[0],
    [form.departmentId]
  );

  const deptDoctors = useMemo(
    () => DOCTORS.filter((d) => d.departmentId === form.departmentId),
    [form.departmentId]
  );

  const deptServices = useMemo(
    () => MEDICAL_SERVICES.filter((s) => s.departmentId === form.departmentId),
    [form.departmentId]
  );

  const selectedDoctor = useMemo(
    () => DOCTORS.find((d) => d.id === form.doctorId) ?? deptDoctors[0] ?? DOCTORS[0],
    [form.doctorId, deptDoctors]
  );

  const selectedService = useMemo(
    () =>
      MEDICAL_SERVICES.find((s) => s.id === form.serviceId) ??
      deptServices[0] ??
      MEDICAL_SERVICES[0],
    [form.serviceId, deptServices]
  );

  const selectedPackage = useMemo(
    () => HEALTH_PACKAGES.find((p) => p.id === form.packageId) ?? HEALTH_PACKAGES[1],
    [form.packageId]
  );

  const estimatedFee = useMemo(() => {
    if (form.visitType === "package") return selectedPackage.price;
    if (form.visitType === "follow-up") return selectedDoctor.followUpFee;
    return selectedService.price;
  }, [form.visitType, selectedPackage, selectedDoctor, selectedService]);

  const availableSlotOptions = useMemo(
    () => (form.visitType === "package" ? PACKAGE_SLOTS : selectedDoctor.slots),
    [form.visitType, selectedDoctor.slots]
  );

  const loadBookedSlots = useCallback(async (doctorId: string, date: string) => {
    if (!doctorId || !date) return;
    setLoadingSlots(true);
    try {
      const params = new URLSearchParams({ doctorId, date });
      const res = await fetch(`/api/appointments?${params.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        setBookedSlots([]);
        return;
      }
      const data = (await res.json()) as { bookedSlots?: string[] };
      const taken = Array.isArray(data.bookedSlots) ? data.bookedSlots : [];
      setBookedSlots(taken);
    } catch {
      setBookedSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  }, []);

  useEffect(() => {
    if (form.visitType === "package") return;
    let active = true;
    const params = new URLSearchParams({
      doctorId: selectedDoctor.id,
      date: form.preferredDate,
    });
    fetch(`/api/appointments?${params.toString()}`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : { bookedSlots: [] }))
      .then((data: { bookedSlots?: string[] }) => {
        if (!active) return;
        setBookedSlots(Array.isArray(data.bookedSlots) ? data.bookedSlots : []);
      })
      .catch(() => {
        if (!active) return;
        setBookedSlots([]);
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [form.visitType, selectedDoctor.id, form.preferredDate]);

  const handleDepartmentChange = (departmentId: DepartmentId) => {
    const nextDoctor =
      DOCTORS.find((d) => d.departmentId === departmentId) ?? DOCTORS[0];
    const nextService =
      MEDICAL_SERVICES.find((s) => s.departmentId === departmentId) ??
      MEDICAL_SERVICES[0];
    setForm((prev) => ({
      ...prev,
      departmentId,
      doctorId: nextDoctor.id,
      serviceId: nextService.id,
      preferredSlot: nextDoctor.slots[0],
    }));
  };

  const handleDoctorChange = (doctorId: string) => {
    const doc = DOCTORS.find((d) => d.id === doctorId);
    setForm((prev) => ({
      ...prev,
      doctorId,
      preferredSlot: doc?.slots[0] ?? prev.preferredSlot,
    }));
  };

  const validateStep3 = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.patientName.trim().length < 2) {
      nextErrors.patientName = "Please enter a fictional patient name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.patientEmail.trim())) {
      nextErrors.patientEmail = "Please enter a valid demo email address.";
    }
    if (!/^[+\d\s-]{8,16}$/.test(form.patientPhone.trim())) {
      nextErrors.patientPhone = "Please enter a placeholder phone number (8–16 digits).";
    }
    const ageNum = Number(form.patientAge);
    if (!form.patientAge || Number.isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      nextErrors.patientAge = "Enter a valid sample age (1–120).";
    }
    if (!form.acknowledgedDemo) {
      nextErrors.acknowledgedDemo =
        "Please acknowledge that no real patient data should be used and no online payment is collected.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError(null);
    if (!validateStep3()) return;

    if (
      form.visitType !== "package" &&
      bookedSlots.includes(form.preferredSlot)
    ) {
      setSubmitError(
        "That slot is already booked. Please go back and select another time."
      );
      setStep(2);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          visitType: form.visitType,
          departmentId:
            form.visitType === "package" ? undefined : form.departmentId,
          serviceId:
            form.visitType === "in-person" ? form.serviceId : undefined,
          packageId:
            form.visitType === "package" ? form.packageId : undefined,
          doctorId: form.visitType === "package" ? undefined : form.doctorId,
          date: form.preferredDate,
          slot: form.preferredSlot,
          patientName: form.patientName.trim(),
          patientEmail: form.patientEmail.trim(),
          patientPhone: form.patientPhone.trim(),
          patientAge: Number(form.patientAge),
          notes: form.notes.trim(),
        }),
      });

      const data = (await res.json().catch(() => null)) as
        | (ConfirmedBooking & { error?: string })
        | null;

      if (!res.ok) {
        if (res.status === 409 && form.visitType !== "package") {
          await loadBookedSlots(selectedDoctor.id, form.preferredDate);
          setStep(2);
        }
        setSubmitError(
          data?.error ?? "Could not save the appointment. Please try again."
        );
        return;
      }

      if (!data?.referenceCode) {
        setSubmitError("Unexpected server response. Please try again.");
        return;
      }

      setConfirmed(data);
    } catch {
      setSubmitError("Network error while saving booking. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setConfirmed(null);
    setSubmitError(null);
    setStep(1);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      patientName: "",
      patientEmail: "",
      patientPhone: "",
      patientAge: "",
      notes: "",
      acknowledgedDemo: false,
    }));
    if (form.visitType !== "package") {
      void loadBookedSlots(selectedDoctor.id, form.preferredDate);
    }
  };

  if (confirmed) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="overflow-hidden rounded-3xl border border-teal-200 bg-white shadow-[0_24px_60px_-24px_rgba(12,35,64,0.18)]">
          <div className="bg-gradient-to-r from-navy-900 via-navy-800 to-teal-700 px-6 py-8 text-white sm:px-10">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-400/20 text-teal-300 ring-1 ring-teal-300/30">
                <ClipboardCheck className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <Badge variant="white" className="bg-teal-400/20 border-teal-300/40 text-teal-100">
                  Saved · Status: {confirmed.status.toUpperCase()}
                </Badge>
                <h2 className="mt-1.5 font-display text-2xl font-bold">
                  Appointment Request Saved
                </h2>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-200">
              Your demo booking request has been saved to Cloudflare D1 with a
              server-computed fee estimate. No online payment has been collected.
            </p>
          </div>

          <div className="p-6 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Reference Code
                </p>
                <p className="mt-0.5 font-mono text-lg font-bold text-navy-900">
                  {confirmed.referenceCode}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs font-medium text-slate-500">
                  Server-Verified Fee Estimate
                </p>
                <p className="font-display text-xl font-bold text-teal-700 tabular-nums">
                  {formatCurrency(Math.round(confirmed.feePaise / 100))}
                </p>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div className="rounded-xl border border-slate-100 bg-surface-subtle p-4">
                <dt className="text-xs font-semibold text-slate-500">
                  Care Type
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">
                  {confirmed.visitType === "package"
                    ? selectedPackage.name
                    : confirmed.visitType === "follow-up"
                      ? `Follow-Up · ${selectedDoctor.departmentName}`
                      : selectedService.name}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-100 bg-surface-subtle p-4">
                <dt className="text-xs font-semibold text-slate-500">
                  Fictional Clinician
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">
                  {confirmed.visitType === "package"
                    ? "Preventive Health Team (No Doctor Slot)"
                    : selectedDoctor.name}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-100 bg-surface-subtle p-4">
                <dt className="text-xs font-semibold text-slate-500">
                  Date & Slot
                </dt>
                <dd className="mt-1 font-semibold text-navy-900 tabular-nums">
                  {formatDisplayDate(confirmed.date)} · {confirmed.slot}
                </dd>
              </div>
              <div className="rounded-xl border border-slate-100 bg-surface-subtle p-4">
                <dt className="text-xs font-semibold text-slate-500">
                  Sample Patient
                </dt>
                <dd className="mt-1 font-semibold text-navy-900">
                  {form.patientName} ({form.patientAge} yrs)
                </dd>
                <dd className="text-xs text-slate-500">{form.patientEmail}</dd>
              </div>
            </dl>

            <DemoNotice
              tone="info"
              title="No Online Payment Collected"
              description="Online Razorpay payment verification and authenticated patient portal views will be added in a future milestone. Do not use real patient data during demo testing."
              className="mt-6"
            />

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                Book Another Demo Slot
              </button>
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
              >
                Return to Homepage
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <DemoNotice
        tone="caution"
        title="Demo Database Connected — Do Not Enter Real Patient Data"
        description="Bookings are saved to Cloudflare D1 for MediCore Demo Hospital with server-computed fees and double-booking protection. No online payment is collected in this milestone."
        className="mb-8"
      />

      {/* Stepper */}
      <ol
        aria-label="Booking progress"
        className="mb-8 grid grid-cols-3 gap-3 sm:gap-4"
      >
        {STEPS.map((item) => {
          const Icon = item.icon;
          const isCurrent = step === item.id;
          const isComplete = step > item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  if (item.id < step) setStep(item.id);
                }}
                disabled={item.id > step}
                className={cn(
                  "flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-all sm:p-4",
                  isCurrent
                    ? "border-teal-500 bg-white shadow-sm ring-1 ring-teal-500/20"
                    : isComplete
                      ? "border-teal-200 bg-teal-50/70 hover:bg-teal-50"
                      : "border-slate-200 bg-slate-50/60 opacity-70 cursor-not-allowed"
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold",
                    isCurrent
                      ? "bg-navy-900 text-white"
                      : isComplete
                        ? "bg-teal-600 text-white"
                        : "bg-slate-200 text-slate-600"
                  )}
                >
                  {isComplete ? (
                    <CheckCircle2 className="h-4.5 w-4.5" aria-hidden="true" />
                  ) : (
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Step {item.id}
                  </p>
                  <p className="truncate font-display text-xs font-bold text-navy-900 sm:text-sm">
                    {item.title}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form Area */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8 lg:col-span-8"
        >
          {step === 1 && (
            <div className="space-y-7">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">
                  1. Choose Visit Type
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Select whether you are previewing a new consultation, follow-up
                  visit, or preventive checkup package.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {[
                    {
                      id: "in-person" as const,
                      label: "OPD / Service",
                      desc: "New consult or test",
                    },
                    {
                      id: "follow-up" as const,
                      label: "Follow-Up Visit",
                      desc: "Returning demo patient",
                    },
                    {
                      id: "package" as const,
                      label: "Health Package",
                      desc: "Preventive bundle",
                    },
                  ].map((option) => {
                    const active = form.visitType === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            visitType: option.id,
                            preferredSlot:
                              option.id === "package"
                                ? PACKAGE_SLOTS[0]
                                : selectedDoctor.slots[0],
                          }))
                        }
                        className={cn(
                          "rounded-2xl border p-4 text-left transition-all",
                          active
                            ? "border-teal-500 bg-teal-50/60 ring-1 ring-teal-500/20"
                            : "border-slate-200 bg-white hover:border-teal-300"
                        )}
                      >
                        <p className="font-display text-sm font-bold text-navy-900">
                          {option.label}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {option.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {form.visitType === "package" ? (
                <div>
                  <label
                    htmlFor="booking-package"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Select Preventive Health Package
                  </label>
                  <div className="mt-3 space-y-3">
                    {HEALTH_PACKAGES.map((pkg) => {
                      const active = form.packageId === pkg.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({ ...prev, packageId: pkg.id }))
                          }
                          className={cn(
                            "flex w-full items-start justify-between gap-4 rounded-2xl border p-4 text-left transition-all",
                            active
                              ? "border-teal-500 bg-teal-50/60 ring-1 ring-teal-500/20"
                              : "border-slate-200 bg-white hover:border-teal-300"
                          )}
                        >
                          <div>
                            <p className="font-display text-sm font-bold text-navy-900">
                              {pkg.name}
                            </p>
                            <p className="mt-0.5 text-xs text-slate-600">
                              {pkg.testsCount} parameters · {pkg.durationHours}
                            </p>
                          </div>
                          <span className="font-display text-base font-bold text-navy-900 tabular-nums">
                            {formatCurrency(pkg.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="booking-department"
                      className="block text-sm font-semibold text-navy-900"
                    >
                      Medical Department
                    </label>
                    <select
                      id="booking-department"
                      value={form.departmentId}
                      onChange={(e) =>
                        handleDepartmentChange(e.target.value as DepartmentId)
                      }
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name} ({dept.opdWing})
                        </option>
                      ))}
                    </select>
                  </div>

                  {form.visitType === "in-person" && (
                    <div>
                      <label
                        htmlFor="booking-service"
                        className="block text-sm font-semibold text-navy-900"
                      >
                        Preferred Service or Consultation
                      </label>
                      <select
                        id="booking-service"
                        value={form.serviceId}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, serviceId: e.target.value }))
                        }
                        className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                      >
                        {deptServices.map((srv) => (
                          <option key={srv.id} value={srv.id}>
                            {srv.name} — {formatCurrency(srv.price)} (Illustrative)
                          </option>
                        ))}
                      </select>
                      <p className="mt-2 text-xs text-slate-500">
                        Preparation note: {selectedService.preparation}
                      </p>
                    </div>
                  )}
                </>
              )}

              <div className="flex justify-end border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 transition-colors"
                >
                  Continue to Schedule
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-7">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">
                  2. Select Clinician & Preferred Slot
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Schedules below are fictional placeholders for demo preview.
                </p>
              </div>

              {form.visitType !== "package" && (
                <div>
                  <p className="text-sm font-semibold text-navy-900">
                    Fictional Specialists in {selectedDept.shortName}
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3">
                    {deptDoctors.map((doc) => {
                      const active = selectedDoctor.id === doc.id;
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => handleDoctorChange(doc.id)}
                          className={cn(
                            "flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all",
                            active
                              ? "border-teal-500 bg-teal-50/60 ring-1 ring-teal-500/20"
                              : "border-slate-200 bg-white hover:border-teal-300"
                          )}
                        >
                          <div className="flex items-center gap-3.5">
                            <DoctorAvatar
                              initials={doc.initials}
                              tone={doc.avatarTone}
                              size="sm"
                            />
                            <div>
                              <p className="font-display text-sm font-bold text-navy-900">
                                {doc.name}
                              </p>
                              <p className="text-xs text-slate-600">
                                {doc.title}
                              </p>
                              <p className="mt-0.5 text-[11px] font-medium text-teal-700">
                                Next: {doc.nextAvailableLabel}
                              </p>
                            </div>
                          </div>
                          <span className="text-right font-display text-sm font-bold text-navy-900 tabular-nums">
                            {formatCurrency(
                              form.visitType === "follow-up"
                                ? doc.followUpFee
                                : doc.consultationFee
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={getTodayIsoDate()}
                    value={form.preferredDate}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        preferredDate: e.target.value,
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-navy-900">
                    {form.visitType === "package"
                      ? "Preferred Morning Check-In Slot"
                      : "Preferred Time Slot"}
                  </p>
                  {loadingSlots && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                      Checking availability...
                    </span>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {availableSlotOptions.map((slot) => {
                    const isBooked =
                      form.visitType !== "package" && bookedSlots.includes(slot);
                    const active = form.preferredSlot === slot && !isBooked;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={isBooked}
                        onClick={() =>
                          setForm((prev) => ({ ...prev, preferredSlot: slot }))
                        }
                        className={cn(
                          "inline-flex flex-col items-center justify-center rounded-xl border px-3 py-2.5 text-sm font-semibold tabular-nums transition-all",
                          isBooked
                            ? "border-slate-200 bg-slate-100 text-slate-400 line-through cursor-not-allowed"
                            : active
                              ? "border-navy-900 bg-navy-900 text-white shadow-xs"
                              : "border-slate-200 bg-white text-slate-700 hover:border-teal-400 hover:text-teal-700"
                        )}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {slot}
                        </span>
                        {isBooked && (
                          <span className="mt-0.5 text-[10px] font-medium no-underline">
                            Booked
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {submitError && (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
                >
                  {submitError}
                </p>
              )}

              <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </button>
                <button
                  type="button"
                  disabled={
                    form.visitType !== "package" &&
                    bookedSlots.includes(form.preferredSlot)
                  }
                  onClick={() => {
                    setSubmitError(null);
                    setStep(3);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Details
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-xl font-bold text-navy-900">
                  3. Sample Patient Details
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Use fictional placeholder values only. Nothing is sent or stored.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="patient-name"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Full Name (Fictional)
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    value={form.patientName}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, patientName: e.target.value }))
                    }
                    placeholder="e.g., Aarav Sharma (Demo)"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                  {errors.patientName && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.patientName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="patient-email"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Demo Email Address
                  </label>
                  <input
                    id="patient-email"
                    type="email"
                    value={form.patientEmail}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, patientEmail: e.target.value }))
                    }
                    placeholder="demo.patient@example.com"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                  {errors.patientEmail && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.patientEmail}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="patient-phone"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Placeholder Phone
                  </label>
                  <input
                    id="patient-phone"
                    type="tel"
                    value={form.patientPhone}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, patientPhone: e.target.value }))
                    }
                    placeholder="+91 90000 00000"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                  {errors.patientPhone && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.patientPhone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="patient-age"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Sample Age
                  </label>
                  <input
                    id="patient-age"
                    type="number"
                    min={1}
                    max={120}
                    value={form.patientAge}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, patientAge: e.target.value }))
                    }
                    placeholder="32"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                  {errors.patientAge && (
                    <p className="mt-1 text-xs font-medium text-rose-600">
                      {errors.patientAge}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="patient-notes"
                    className="block text-sm font-semibold text-navy-900"
                  >
                    Optional Reason for Visit (Do not enter real medical data)
                  </label>
                  <textarea
                    id="patient-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, notes: e.target.value }))
                    }
                    placeholder="e.g., Sample preventive consultation check"
                    className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  />
                </div>
              </div>

              <label className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.acknowledgedDemo}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      acknowledgedDemo: e.target.checked,
                    }))
                  }
                  className="mt-0.5 h-4 w-4 rounded border-amber-400 text-teal-600 focus:ring-teal-500"
                />
                <span>
                  I confirm I am using <strong>fictional test details</strong>{" "}
                  and understand this demo booking is saved to Cloudflare D1 with
                  no online payment collected.
                </span>
              </label>
              {errors.acknowledgedDemo && (
                <p className="text-xs font-medium text-rose-600">
                  {errors.acknowledgedDemo}
                </p>
              )}
              {submitError && (
                <p
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700"
                >
                  {submitError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50 disabled:opacity-50"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  Back
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-600 px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-navy-900 transition-colors disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
                      Saving Booking...
                    </>
                  ) : (
                    <>
                      <ClipboardCheck className="h-4.5 w-4.5" aria-hidden="true" />
                      Save Appointment Request
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Sticky Live Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-[132px] rounded-3xl border border-navy-100 bg-navy-950 p-6 text-white shadow-[0_24px_48px_-22px_rgba(8,24,43,0.4)]">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold">
                Visit Preview Summary
              </h3>
              <Badge
                variant="white"
                className="bg-amber-400/20 border-amber-300/35 text-amber-100 text-[10.5px] px-2.5"
              >
                Demo Only
              </Badge>
            </div>

            <div className="mt-5 space-y-4 border-t border-white/10 pt-5 text-sm">
              <div>
                <p className="text-xs text-slate-400">Selection</p>
                <p className="mt-0.5 font-semibold text-white">
                  {form.visitType === "package"
                    ? selectedPackage.name
                    : form.visitType === "follow-up"
                      ? `Follow-Up Visit`
                      : selectedService.name}
                </p>
                <p className="text-xs text-teal-300">
                  {form.visitType === "package"
                    ? `${selectedPackage.testsCount} screening parameters`
                    : selectedDept.name}
                </p>
              </div>

              {form.visitType !== "package" && (
                <div>
                  <p className="text-xs text-slate-400">Fictional Clinician</p>
                  <p className="mt-0.5 font-semibold text-white">
                    {selectedDoctor.name}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs text-slate-400">Schedule Preview</p>
                <p className="mt-0.5 font-semibold text-white tabular-nums">
                  {formatDisplayDate(form.preferredDate)}
                </p>
                <p className="text-xs text-teal-300 tabular-nums">
                  {form.preferredSlot}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-white/[0.06] p-4 border border-white/10">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Illustrative Tariff</span>
                <span className="font-display text-lg font-bold text-teal-300 tabular-nums">
                  {formatCurrency(estimatedFee)}
                </span>
              </div>
              <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-400">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-400" aria-hidden="true" />
                No payment is collected now. Final prices are always verified by
                the backend server.
              </p>
            </div>

            <div className="mt-5 flex items-start gap-2 text-[11px] leading-relaxed text-slate-400">
              <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
              <span>
                Reminder: never enter real patient health information during
                frontend development.
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
