"use client";

import { useState, useEffect } from "react";
import { Card, CardTitle } from "@/components/ui/Card";
import { StatCard } from "@/components/shared/StatCard";
import { BarChart3, Clock, CheckCircle, AlertTriangle, TrendingUp, Users } from "lucide-react";
import dynamic from "next/dynamic";
import type { OverviewStats, TrendPoint } from "@/types";

const TrendChart = dynamic(() => import("@/components/charts/TrendChart"), { ssr: false, loading: () => <div className="h-[300px] animate-pulse bg-gray-100 rounded" /> });
const CategoryChart = dynamic(() => import("@/components/charts/CategoryChart"), { ssr: false, loading: () => <div className="h-[300px] animate-pulse bg-gray-100 rounded" /> });
const DepartmentChart = dynamic(() => import("@/components/charts/DepartmentChart"), { ssr: false, loading: () => <div className="h-[300px] animate-pulse bg-gray-100 rounded" /> });

export default function MayorDashboardPage() {
  const [stats, setStats] = useState<OverviewStats | null>(null);
  const [trends, setTrends] = useState<TrendPoint[]>([]);
  const [deptData, setDeptData] = useState<{ name: string; resolved: number; pending: number }[]>([]);

  useEffect(() => {
    fetch("/api/stats/overview").then(r => r.json()).then(d => { if (d.success) setStats(d.data); });
    fetch("/api/stats/trends?days=30").then(r => r.json()).then(d => { if (d.success) setTrends(d.data); });
    fetch("/api/departments").then(r => r.json()).then(d => {
      if (d.success) {
        setDeptData(d.data.map((dept: { name: string; resolvedTickets: number; activeTickets: number }) => ({
          name: dept.name.length > 12 ? dept.name.slice(0, 12) + "..." : dept.name,
          resolved: dept.resolvedTickets,
          pending: dept.activeTickets,
        })));
      }
    });
  }, []);

  if (!stats) return <div className="flex h-64 items-center justify-center"><div className="h-8 w-8 animate-spin rounded-full border-4 border-[var(--color-primary)] border-t-transparent" /></div>;

  const categoryData = Object.entries(stats.ticketsByCategory).map(([name, value]) => ({
    name: name.replace(/_/g, " ").replace(/^\w/, c => c.toUpperCase()),
    value,
  }));

  return (
    <div className="space-y-6">
      <h1 className="font-[family-name:var(--font-hind)] text-2xl font-bold">City Overview</h1>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Complaints" value={stats.totalTickets} icon={BarChart3} trend={{ value: 12, isPositive: true }} />
        <StatCard title="Resolved" value={stats.resolvedTickets} icon={CheckCircle} iconColor="text-green-600" />
        <StatCard title="Escalated" value={stats.escalatedTickets} icon={AlertTriangle} iconColor="text-red-600" />
        <StatCard title="Avg Resolution" value={`${stats.avgResolutionHours}h`} icon={Clock} iconColor="text-blue-600" />
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardTitle>Complaint Trends (30 Days)</CardTitle>
          <div className="mt-4 h-[300px]">
            <TrendChart data={trends} />
          </div>
        </Card>
        <Card>
          <CardTitle>Category Distribution</CardTitle>
          <div className="mt-4 h-[300px]">
            <CategoryChart data={categoryData} />
          </div>
        </Card>
      </div>

      {/* Department Comparison */}
      <Card>
        <CardTitle>Department Comparison</CardTitle>
        <div className="mt-4 h-[350px]">
          <DepartmentChart data={deptData} />
        </div>
      </Card>

      {/* Extra stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100"><Users className="h-5 w-5 text-green-600" /></div>
            <div>
              <p className="text-sm text-[var(--color-muted-foreground)]">Citizen Satisfaction</p>
              <p className="text-xl font-bold">{stats.citizenSatisfactionAvg}/5</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100"><TrendingUp className="h-5 w-5 text-blue-600" /></div>
            <div>
              <p className="text-sm text-[var(--color-muted-foreground)]">SLA Compliance</p>
              <p className="text-xl font-bold">{stats.slaCompliancePercent}%</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-100"><Clock className="h-5 w-5 text-yellow-600" /></div>
            <div>
              <p className="text-sm text-[var(--color-muted-foreground)]">Open Tickets</p>
              <p className="text-xl font-bold">{stats.openTickets}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
