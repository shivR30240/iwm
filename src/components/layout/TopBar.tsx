"use client";

import { useAuth } from "@/lib/auth/context";
import { Button } from "@/components/ui/Button";
import { LogOut, Bell, Menu } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import type { SidebarItem } from "./Sidebar";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

interface TopBarProps {
  sidebarItems?: SidebarItem[];
}

export function TopBar({ sidebarItems }: TopBarProps) {
  const { user, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-white px-4 lg:px-6">
        <div className="flex items-center gap-3">
          {sidebarItems && (
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[var(--color-muted)] lg:hidden" aria-label="Toggle menu">
              <Menu className="h-5 w-5" />
            </button>
          )}
          <Breadcrumbs />
        </div>
        <div className="flex items-center gap-3">
          <button className="relative flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--color-muted)]" aria-label="Notifications">
            <Bell className="h-5 w-5 text-[var(--color-muted-foreground)]" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[var(--color-danger)]" />
          </button>
          {user && (
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-bold text-white">
                {user.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
              </div>
              <div className="text-left">
                <p className="text-sm font-medium leading-tight">{user.name}</p>
                <p className="text-xs text-[var(--color-muted-foreground)] capitalize">{user.role.replace(/_/g, " ")}</p>
              </div>
            </div>
          )}
          <Button variant="ghost" size="sm" onClick={logout}>
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </header>

      {/* Mobile sidebar drawer */}
      {mobileMenuOpen && sidebarItems && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileMenuOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-64 bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-[var(--color-border)] px-4">
              <span className="font-bold text-[var(--color-primary)]">Menu</span>
              <button onClick={() => setMobileMenuOpen(false)} className="h-8 w-8 flex items-center justify-center rounded hover:bg-[var(--color-muted)]">
                &times;
              </button>
            </div>
            <nav className="p-2">
              {sidebarItems.map(item => (
                <Link key={item.href} href={item.href} onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    pathname === item.href || pathname.startsWith(item.href + "/")
                      ? "bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
                      : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-muted)]"
                  )}>
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}

function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const labels: Record<string, string> = {
    admin: "Admin",
    dashboard: "Dashboard",
    department: "Department",
    field: "Field Staff",
    mayor: "Mayor",
    tickets: "Tickets",
    users: "Users",
    departments: "Departments",
    performance: "Performance",
    map: "Map",
    tasks: "Tasks",
    heatmap: "Heatmap",
    "ivr-config": "IVR Config",
  };

  return (
    <nav aria-label="Breadcrumb" className="hidden sm:block">
      <ol className="flex items-center gap-1 text-sm text-[var(--color-muted-foreground)]">
        {segments.map((seg, i) => {
          const href = "/" + segments.slice(0, i + 1).join("/");
          const isLast = i === segments.length - 1;
          const label = labels[seg] || (seg.startsWith("IVC") ? seg : seg.charAt(0).toUpperCase() + seg.slice(1));
          return (
            <li key={href} className="flex items-center gap-1">
              {i > 0 && <span className="text-[var(--color-border)]">/</span>}
              {isLast ? (
                <span className="font-medium text-[var(--color-foreground)]">{label}</span>
              ) : (
                <Link href={href} className="hover:text-[var(--color-primary)] transition-colors">{label}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
