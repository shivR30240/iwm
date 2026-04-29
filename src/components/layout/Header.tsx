"use client";

import Link from "next/link";
import { useState } from "react";
import { Phone, Menu, X, LogIn } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { useAuth } from "@/lib/auth/context";
import { Button } from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/check-status", label: "Check Status" },
  { href: "/faqs", label: "FAQs" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();

  const dashboardRoute = user?.role === "super_admin" ? "/admin"
    : user?.role === "field_staff" ? "/dashboard/field"
    : user?.role === "department_head" || user?.role === "officer" ? "/dashboard/department"
    : "/admin";

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary)]">
            <Phone className="h-5 w-5 text-white" />
          </div>
          <div className="hidden sm:block">
            <span className="text-lg font-bold text-[var(--color-primary)]">Voice-Connect</span>
            <span className="ml-1 text-xs text-[var(--color-muted-foreground)]">Indore</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map(link => (
            <Link key={link.href} href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-foreground)] transition-colors hover:bg-[var(--color-muted)] hover:text-[var(--color-primary)]">
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-2">
          <a href="tel:1800XXXXXXX" className="hidden items-center gap-1 rounded-lg bg-[var(--color-accent)]/10 px-3 py-1.5 text-sm font-semibold text-[var(--color-accent-dark)] sm:flex">
            <Phone className="h-4 w-4" />
            1800-XXX-XXXX
          </a>
          {isAuthenticated ? (
            <Link href={dashboardRoute}>
              <Button size="sm">Dashboard</Button>
            </Link>
          ) : (
            <Link href="/login">
              <Button size="sm" variant="outline">
                <LogIn className="h-4 w-4" /> Login
              </Button>
            </Link>
          )}
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[var(--color-muted)] md:hidden"
            aria-label="Toggle menu">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="border-t border-[var(--color-border)] bg-white md:hidden">
          <nav className="flex flex-col p-4" aria-label="Mobile navigation">
            {NAV_LINKS.map(link => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-[var(--color-foreground)] hover:bg-[var(--color-muted)]">
                {link.label}
              </Link>
            ))}
            <a href="tel:1800XXXXXXX" className="mt-2 flex items-center gap-2 rounded-lg bg-[var(--color-accent)]/10 px-3 py-3 text-base font-semibold text-[var(--color-accent-dark)]">
              <Phone className="h-5 w-5" />
              Call Helpline: 1800-XXX-XXXX
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
