"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, EyeOff } from "lucide-react";
import { DemoNotice } from "@/components/ui/demo-notice";
import { cn } from "@/lib/format";

function getPasswordStrength(pw: string): { score: number; label: string } {
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;

  const labels = ["Too short", "Weak", "Fair", "Good", "Strong"];
  return { score, label: labels[score] };
}

export function RegisterForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewDone, setPreviewDone] = useState(false);

  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = "Enter a fictional full name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid demo email address.";
    }
    if (!/^[+\d\s-]{8,16}$/.test(phone.trim())) {
      nextErrors.phone = "Enter a placeholder phone number (8–16 digits).";
    }
    if (!dob) {
      nextErrors.dob = "Select a sample date of birth.";
    }
    if (password.length < 8) {
      nextErrors.password = "Use at least 8 characters for the demo password.";
    }
    if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    if (!consent) {
      nextErrors.consent =
        "Please acknowledge that this is a frontend-only registration preview.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setPreviewDone(true);
    }
  };

  return (
    <div className="mx-auto max-w-lg">
      <h2 className="font-display text-2xl font-bold text-navy-900">
        Patient Registration Preview
      </h2>
      <p className="mt-1.5 text-sm text-slate-600">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-teal-700 hover:underline"
        >
          Patient login
        </Link>
      </p>

      <DemoNotice
        tone="caution"
        title="No Real Accounts Are Created"
        description="Use fictional details only. Backend registration, email verification, and patient records will be implemented in the NestJS backend milestone."
        className="mt-5"
      />

      {previewDone ? (
        <div className="mt-6 rounded-2xl border border-teal-200 bg-teal-50/70 p-6 text-sm text-navy-900">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-base font-bold">
                Registration Form Validated (Demo Preview)
              </p>
              <p className="mt-1.5 leading-relaxed text-slate-600">
                No patient record was created and no data left your browser.
                This confirmation demonstrates client-side form validation only.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewDone(false);
                    setFullName("");
                    setEmail("");
                    setPhone("");
                    setDob("");
                    setGender("");
                    setPassword("");
                    setConfirmPassword("");
                    setConsent(false);
                  }}
                  className="rounded-xl border border-teal-300 bg-white px-4 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50"
                >
                  Clear & Reset
                </button>
                <Link
                  href="/login"
                  className="rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
                >
                  Go to Login Preview
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="reg-name"
              className="block text-sm font-semibold text-navy-900"
            >
              Full Name (Fictional)
            </label>
            <input
              id="reg-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g., Diya Nair (Demo)"
              autoComplete="off"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs font-medium text-rose-600">{errors.fullName}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-email"
                className="block text-sm font-semibold text-navy-900"
              >
                Demo Email
              </label>
              <input
                id="reg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="demo@example.com"
                autoComplete="off"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.email}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="reg-phone"
                className="block text-sm font-semibold text-navy-900"
              >
                Placeholder Mobile
              </label>
              <input
                id="reg-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 90000 00000"
                autoComplete="off"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
              {errors.phone && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.phone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-dob"
                className="block text-sm font-semibold text-navy-900"
              >
                Sample Date of Birth
              </label>
              <input
                id="reg-dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
              {errors.dob && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.dob}</p>
              )}
            </div>
            <div>
              <label
                htmlFor="reg-gender"
                className="block text-sm font-semibold text-navy-900"
              >
                Gender (Optional)
              </label>
              <select
                id="reg-gender"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              >
                <option value="">Prefer not to say</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="non-binary">Non-binary</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="reg-password"
                className="block text-sm font-semibold text-navy-900"
              >
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2.5 pl-4 pr-10 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-navy-900"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {password.length > 0 && (
                <div className="mt-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4].map((bar) => (
                      <span
                        key={bar}
                        className={cn(
                          "h-1 flex-1 rounded-full transition-colors",
                          strength.score >= bar
                            ? strength.score <= 1
                              ? "bg-rose-400"
                              : strength.score === 2
                                ? "bg-amber-400"
                                : "bg-teal-500"
                            : "bg-slate-200"
                        )}
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Strength: <span className="font-semibold">{strength.label}</span>
                  </p>
                </div>
              )}
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.password}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="reg-confirm"
                className="block text-sm font-semibold text-navy-900"
              >
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                autoComplete="new-password"
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
              {errors.confirmPassword && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.confirmPassword}
                </p>
              )}
            </div>
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs leading-relaxed text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            <span>
              I confirm I am using fictional test data and understand that no
              real patient profile is created in this frontend milestone.
            </span>
          </label>
          {errors.consent && (
            <p className="text-xs font-medium text-rose-600">{errors.consent}</p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
          >
            Preview Registration
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}
