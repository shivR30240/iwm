"use client";

import { useState, useEffect } from "react";
import { StatCard } from "@/components/shared/StatCard";
import { Card, CardTitle } from "@/components/ui/Card";
import { Users, Building2, BarChart3, Shield, ArrowRight } from "lucide-react";
import Link from "next/link";
import type { OverviewStats } from "@/types";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [userCount, setUserCount] = useState(0);
  const [deptCount, setDeptCount] = useState(0);

  useEffect(() => {
    fetch("/api/stats/overview").then(r => r.json()).then(d => { if (d.success) setStats(d.data); });
    fetch("/api/users").then(r => r.json()).then(d => { if (d.success) setUserCount(d.data.length); });
    fetch("/api/departments").then(r => r.json()).then(d => { if (d.success) setDeptCount(d.data.length); });
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="font-[family-name:var(--font-hind)] text-2xl font-bold">System Overview</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Users" value={userCount} icon={Users} trend={{ value: 5, isPositive: true }} />
        <StatCard title="Departments" value={deptCount} icon={Building2} iconColor="text-purple-600" />
        <StatCard title="Total Complaints" value={stats?.totalTickets || 0} icon={BarChart3} iconColor="text-blue-600" />
        <StatCard title="System Uptime" value="99.9%" icon={Shield} iconColor="text-green-600" />
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { href: "/admin/users", title: "User Management", desc: "Manage staff accounts and roles", icon: Users, color: "bg-blue-50 text-blue-600" },
          { href: "/admin/departments", title: "Department Settings", desc: "Configure departments and SLAs", icon: Building2, color: "bg-purple-50 text-purple-600" },
          { href: "/admin/ivr-config", title: "IVR Configuration", desc: "Configure voice menu flows", icon: Shield, color: "bg-green-50 text-green-600" },
        ].map(link => (
          <Link key={link.href} href={link.href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
              <div className="flex items-start gap-4">
                <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${link.color}`}>
                  <link.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{link.title}</h3>
                  <p className="mt-1 text-sm text-[var(--color-muted-foreground)]">{link.desc}</p>
                </div>
                <ArrowRight className="h-5 w-5 text-[var(--color-muted-foreground)]" />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Status Overview */}
      {stats && (
        <Card>
          <CardTitle>Ticket Status Distribution</CardTitle>
          <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Object.entries(stats.ticketsByStatus).map(([status, count]) => (
              <div key={status} className="rounded-lg border border-[var(--color-border)] p-3 text-center">
                <p className="text-xl font-bold">{count}</p>
                <p className="text-xs text-[var(--color-muted-foreground)] capitalize">{status.replace(/_/g, " ")}</p>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
