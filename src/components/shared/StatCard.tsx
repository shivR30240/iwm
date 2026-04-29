import { cn } from "@/lib/utils/cn";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: { value: number; isPositive: boolean };
  className?: string;
  iconColor?: string;
}

export function StatCard({ title, value, icon: Icon, trend, className, iconColor = "text-[var(--color-primary)]" }: StatCardProps) {
  return (
    <div className={cn("rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-sm", className)}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[var(--color-muted-foreground)]">{title}</p>
          <p className="mt-1 text-2xl font-bold text-[var(--color-foreground)]">{value}</p>
          {trend && (
            <p className={cn("mt-1 text-xs font-medium", trend.isPositive ? "text-green-600" : "text-red-600")}>
              {trend.isPositive ? "+" : ""}{trend.value}% vs last month
            </p>
          )}
        </div>
        <div className={cn("flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-muted)]", iconColor)}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
