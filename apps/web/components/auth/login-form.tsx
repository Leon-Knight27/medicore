"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Eye, EyeOff, Mail, Phone } from "lucide-react";
import { DemoNotice } from "@/components/ui/demo-notice";
import { cn } from "@/lib/format";

type LoginMethod = "email" | "mobile";

export function LoginForm() {
  const [method, setMethod] = useState<LoginMethod>("email");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewDone, setPreviewDone] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);

    if (method === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier.trim())) {
        setError("Please enter a valid demo email address.");
        return;
      }
    } else if (!/^[+\d\s-]{8,16}$/.test(identifier.trim())) {
      setError("Please enter a placeholder mobile number (8–16 digits).");
      return;
    }

    if (password.length < 6) {
      setError("Please enter at least 6 characters for the demo password field.");
      return;
    }

    setPreviewDone(true);
  };

  return (
    <div className="mx-auto max-w-md">
      <h2 className="font-display text-2xl font-bold text-navy-900">
        Patient Portal Sign In
      </h2>
      <p className="mt-1.5 text-sm text-slate-600">
        New to MediCore Demo Hospital?{" "}
        <Link
          href="/register"
          className="font-semibold text-teal-700 hover:underline"
        >
          Preview registration
        </Link>
      </p>

      <DemoNotice
        tone="caution"
        title="Authentication Not Connected Yet"
        description="This login screen is a frontend UI preview only. Submitting credentials does not authenticate with a backend or create a session."
        className="mt-6"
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
                Login Form Validated (Demo Preview)
              </p>
              <p className="mt-1.5 leading-relaxed text-slate-600">
                No sign-in occurred because backend authentication is planned for
                the next milestone. No credentials were transmitted or stored.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewDone(false);
                    setIdentifier("");
                    setPassword("");
                  }}
                  className="rounded-xl border border-teal-300 bg-white px-4 py-2 text-xs font-semibold text-teal-800 hover:bg-teal-50"
                >
                  Reset Preview
                </button>
                <Link
                  href="/appointments"
                  className="rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
                >
                  Preview Booking Flow
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {/* Email / Mobile Toggle */}
          <div
            role="tablist"
            aria-label="Sign in method"
            className="grid grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={method === "email"}
              onClick={() => {
                setMethod("email");
                setIdentifier("");
                setError(null);
              }}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all",
                method === "email"
                  ? "bg-white text-navy-900 shadow-xs"
                  : "text-slate-600 hover:text-navy-900"
              )}
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Email Address
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === "mobile"}
              onClick={() => {
                setMethod("mobile");
                setIdentifier("");
                setError(null);
              }}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all",
                method === "mobile"
                  ? "bg-white text-navy-900 shadow-xs"
                  : "text-slate-600 hover:text-navy-900"
              )}
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              Mobile Number
            </button>
          </div>

          <div>
            <label
              htmlFor="login-identifier"
              className="block text-sm font-semibold text-navy-900"
            >
              {method === "email" ? "Demo Email" : "Placeholder Mobile"}
            </label>
            <input
              id="login-identifier"
              type={method === "email" ? "email" : "tel"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={
                method === "email"
                  ? "patient.demo@example.com"
                  : "+91 90000 00000"
              }
              autoComplete="off"
              className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
            />
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-navy-900"
              >
                Password
              </label>
              <span className="text-xs font-medium text-slate-400">
                Reset pending backend
              </span>
            </div>
            <div className="relative mt-1.5">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter placeholder password"
                autoComplete="off"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-3 pl-4 pr-11 text-sm text-navy-900 placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-slate-400 hover:text-navy-900"
              >
                {showPassword ? (
                  <EyeOff className="h-4.5 w-4.5" />
                ) : (
                  <Eye className="h-4.5 w-4.5" />
                )}
              </button>
            </div>
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm text-slate-600 cursor-pointer">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
            />
            Remember UI preview preference
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
          >
            Preview Sign In
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}
