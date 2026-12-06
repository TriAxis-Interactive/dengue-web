import * as React from "react";
import { AlertTriangle, Inbox, RefreshCw, TrendingDown, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  cn,
  formatSignedPercent,
  getAlertSeverityMeta,
  getAlertStatusMeta,
  getPriorityMeta,
  getReportStatusMeta,
  getRiskMeta,
} from "@/lib/utils";
import type { AlertSeverity, AlertStatus, ReportPriority, ReportStatus, RiskLevel } from "@/types";

export function PageHeader({
  title,
  description,
  badge,
  actions,
}: {
  title: string;
  description?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{title}</h1>
          {badge}
        </div>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
    </div>
  );
}

export function StatCard({
  label,
  value,
  subtitle,
  deltaPct,
  deltaLabel,
  icon: Icon,
  tone = "default",
}: {
  label: string;
  value: string | number;
  subtitle?: string;
  deltaPct?: number;
  deltaLabel?: string;
  icon?: React.ComponentType<{ className?: string }>;
  tone?: "default" | "critical" | "warning" | "teal";
}) {
  const accentRing =
    tone === "critical"
      ? "border-l-4 border-l-red-600"
      : tone === "warning"
        ? "border-l-4 border-l-amber-500"
        : tone === "teal"
          ? "border-l-4 border-l-accent"
          : "border-l-4 border-l-primary";

  const isPositiveDelta = deltaPct !== undefined && deltaPct > 0;
  const isNegativeDelta = deltaPct !== undefined && deltaPct < 0;

  return (
    <Card className={cn("overflow-hidden", accentRing)}>
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold tracking-tight text-foreground tabular-nums sm:text-3xl">{value}</p>
          </div>
          {Icon ? (
            <div className="rounded-md bg-secondary/80 p-2 text-primary">
              <Icon className="h-4 w-4" />
            </div>
          ) : null}
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
          {deltaPct !== undefined ? (
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-semibold tabular-nums",
                isPositiveDelta
                  ? "bg-red-50 text-red-700"
                  : isNegativeDelta
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-700"
              )}
            >
              {isPositiveDelta ? (
                <TrendingUp className="h-3 w-3" />
              ) : isNegativeDelta ? (
                <TrendingDown className="h-3 w-3" />
              ) : null}
              {formatSignedPercent(deltaPct)}
            </span>
          ) : null}
          {deltaLabel ? <span className="text-muted-foreground">{deltaLabel}</span> : null}
          {subtitle ? <span className="text-muted-foreground">{subtitle}</span> : null}
        </div>
      </CardContent>
    </Card>
  );
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  const meta = getRiskMeta(level);
  return (
    <Badge className={meta.badgeClass}>
      <span className={cn("h-1.5 w-1.5 rounded-full", meta.dotClass)} />
      {meta.label}
    </Badge>
  );
}

export function ReportStatusBadge({ status }: { status: ReportStatus }) {
  const meta = getReportStatusMeta(status);
  return <Badge className={meta.badgeClass}>{meta.label}</Badge>;
}

export function PriorityBadge({ priority }: { priority: ReportPriority }) {
  const meta = getPriorityMeta(priority);
  return <Badge className={meta.badgeClass}>{meta.label}</Badge>;
}

export function AlertSeverityBadge({ severity }: { severity: AlertSeverity }) {
  const meta = getAlertSeverityMeta(severity);
  return <Badge className={meta.badgeClass}>{meta.label}</Badge>;
}

export function AlertStatusBadge({ status }: { status: AlertStatus }) {
  const meta = getAlertStatusMeta(status);
  return <Badge className={meta.badgeClass}>{meta.label}</Badge>;
}

export function LoadingCardsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i}>
          <CardContent className="p-5 space-y-3">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-8 w-24" />
            <Skeleton className="h-3.5 w-36" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function ChartSkeleton({ height = "h-[320px]" }: { height?: string }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-3.5 w-72" />
      </CardHeader>
      <CardContent>
        <Skeleton className={cn("w-full rounded-md", height)} />
      </CardContent>
    </Card>
  );
}

export function TableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <Skeleton className="h-9 w-full" />
        {Array.from({ length: rows }).map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </CardContent>
    </Card>
  );
}

export function EmptyState({
  title,
  description,
  icon: Icon = Inbox,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  icon?: React.ComponentType<{ className?: string }>;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <div className="mb-3 rounded-full bg-secondary p-3 text-muted-foreground">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>
        {actionLabel && onAction ? (
          <Button variant="outline" size="sm" className="mt-4" onClick={onAction}>
            {actionLabel}
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function ErrorState({
  title = "Unable to load surveillance data",
  message,
  onRetry,
}: {
  title?: string;
  message?: string;
  onRetry?: () => void;
}) {
  return (
    <Card className="border-red-200 bg-red-50/40">
      <CardContent className="flex flex-col items-center justify-center py-10 text-center">
        <div className="mb-3 rounded-full bg-red-100 p-3 text-red-700">
          <AlertTriangle className="h-6 w-6" />
        </div>
        <h3 className="text-base font-semibold text-red-900">{title}</h3>
        <p className="mt-1 max-w-md text-sm text-red-800/80">
          {message || "An error occurred while contacting the FastAPI backend. Please verify connectivity and retry."}
        </p>
        {onRetry ? (
          <Button variant="outline" size="sm" className="mt-4 border-red-300 bg-white hover:bg-red-50" onClick={onRetry}>
            <RefreshCw className="h-3.5 w-3.5" />
            Retry Request
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

