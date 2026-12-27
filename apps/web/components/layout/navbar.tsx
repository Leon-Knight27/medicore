"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarCheck2,
  Clock,
  Menu,
  PhoneCall,
  UserRound,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { cn } from "@/lib/format";
import { HOSPITAL_PROFILE } from "@/lib/hospital-data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/doctors", label: "Doctors" },
  { href: "/appointments", label: "Appointments" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top utility bar */}
      <div className="bg-navy-950 text-slate-200 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-medium text-teal-300">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-pulse-ring absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
              </span>
              Demo Preview · Illustrative Hospital Data
            </span>
            <span className="hidden items-center gap-1.5 text-slate-300 md:inline-flex">
              <Clock className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
              OPD: 8:00 AM – 8:00 PM
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <PhoneCall className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
              <span className="hidden sm:inline text-slate-400">24/7 Helpline:</span>
              <span className="font-semibold tabular-nums">
                {HOSPITAL_PROFILE.emergencyPhone}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Main sticky navigation */}
      <nav
        aria-label="Primary navigation"
        className={cn(
          "transition-all duration-200 border-b",
          scrolled
            ? "bg-white/95 backdrop-blur-md border-slate-200/80 shadow-sm"
            : "bg-white/90 backdrop-blur-sm border-slate-100"
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="rounded-xl focus-visible:outline-2 focus-visible:outline-teal-600"
            aria-label="MediCore Demo Hospital Home"
          >
            <BrandLogo />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150",
                    active
                      ? "bg-navy-50 text-navy-900 font-semibold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-navy-900"
                  )}
                >
                  {link.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-teal-500"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            <Link
              href="/login"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                isActive("/login") || isActive("/register")
                  ? "bg-navy-50 text-navy-900"
                  : "text-navy-900 hover:bg-slate-100"
              )}
            >
              <UserRound className="h-4 w-4 text-teal-600" aria-hidden="true" />
              Patient Login
            </Link>
            <Link
              href="/appointments"
              className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-teal-700 hover:shadow-md active:scale-[0.98]"
            >
              <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
              Book Appointment
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-900 transition-colors hover:bg-slate-50 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-slate-100 bg-white px-4 pb-6 pt-3 shadow-lg lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                      active
                        ? "bg-teal-50 text-teal-800"
                        : "text-slate-700 hover:bg-slate-50 hover:text-navy-900"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-4 sm:grid-cols-2">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
              >
                <UserRound className="h-4 w-4 text-teal-600" aria-hidden="true" />
                Patient Login
              </Link>
              <Link
                href="/appointments"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-700"
              >
                <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                Book Appointment
              </Link>
            </div>
            <p className="mt-3 text-center text-xs text-slate-500">
              New patient?{" "}
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="font-semibold text-teal-700 hover:underline"
              >
                Preview registration
              </Link>
            </p>
          </div>
        )}
      </nav>
    </header>
  );
}
