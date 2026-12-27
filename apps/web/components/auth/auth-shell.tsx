import Link from "next/link";
import { ArrowLeft, CheckCircle2, Lock, ShieldCheck } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";

interface AuthShellProps {
  title: string;
  subtitle: string;
  highlights: string[];
  children: React.ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  highlights,
  children,
}: AuthShellProps) {
  return (
    <section className="flex-1 bg-surface-subtle/60 py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to MediCore Demo Hospital
          </Link>
        </div>

        <div className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-[0_24px_60px_-28px_rgba(8,24,43,0.18)] lg:grid-cols-12">
          {/* Left brand panel */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-teal-800 p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-navy-600/40 blur-3xl"
            />

            <div className="relative">
              <BrandLogo variant="dark" />
              <h1 className="mt-8 font-display text-3xl font-bold tracking-tight leading-tight">
                {title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                {subtitle}
              </p>

              <ul className="mt-8 space-y-3 text-sm text-slate-100">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-300"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative mt-10 rounded-2xl border border-white/15 bg-white/[0.06] p-4 text-xs leading-relaxed text-slate-200 backdrop-blur-xs">
              <p className="flex items-center gap-2 font-semibold text-teal-200">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Tenant-Scoped Architecture Preview
              </p>
              <p className="mt-1.5 text-slate-300">
                Server-enforced authentication, RBAC, and audit logging will be
                integrated with the NestJS backend in the next milestone.
              </p>
              <p className="mt-2 flex items-center gap-1.5 text-slate-400">
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                Do not enter real credentials or patient data.
              </p>
            </div>
          </div>

          {/* Right form panel */}
          <div className="p-6 sm:p-10 lg:col-span-7 lg:p-12">{children}</div>
        </div>
      </div>
    </section>
  );
}
