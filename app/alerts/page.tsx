"use client";

import * as React from "react";
import Link from "next/link";
import { Bell, Check, CheckCheck, Loader2, RotateCcw, Search, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  AlertSeverityBadge,
  AlertStatusBadge,
  EmptyState,
  ErrorState,
  LoadingCardsSkeleton,
  PageHeader,
  StatCard,
  TableSkeleton,
} from "@/components/ui/state-views";
import { alertTriageCaption } from "@/lib/alert-adapter";
import { DISTRICT_OPTIONS } from "@/lib/mock-data";
import { useAlerts, useUpdateAlertStatus } from "@/lib/queries";
import { cn, formatDateTime, getAlertCategoryLabel, getAlertSeverityMeta } from "@/lib/utils";
import type { AlertCategory, AlertSeverity, AlertStatus } from "@/types";

export default function AlertsPage() {
  const [search, setSearch] = React.useState("");
  const [severity, setSeverity] = React.useState<AlertSeverity | "all">("all");
  const [category, setCategory] = React.useState<AlertCategory | "all">("all");
  const [status, setStatus] = React.useState<AlertStatus | "all">("all");
  const [districtId, setDistrictId] = React.useState("all");

  const { data, isLoading, isError, error, refetch } = useAlerts({
    search,
    severity,
    category,
    status,
    districtId,
  });

  const updateMutation = useUpdateAlertStatus();

  const criticalActive = data?.filter((a) => a.status === "active" && a.severity === "critical").length ?? 0;
  const highActive = data?.filter((a) => a.status === "active" && a.severity === "high").length ?? 0;
  const acknowledgedCount = data?.filter((a) => a.status === "acknowledged").length ?? 0;
  const resolvedCount = data?.filter((a) => a.status === "resolved").length ?? 0;

  const resetFilters = () => {
    setSearch("");
    setSeverity("all");
    setCategory("all");
    setStatus("all");
    setDistrictId("all");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Early-Warning Alerts & Signals"
        description="Epidemiological threshold breaches, forecast surges, breeding clusters, and high-confidence CNN signals requiring authority action."
      />

      {/* Filter Toolbar */}
      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search alert title, district, or MOH..."
              className="pl-8"
            />
          </div>

          <Select value={severity} onValueChange={(v) => setSeverity(v as AlertSeverity | "all")}>
            <SelectTrigger className="w-[145px]">
              <SelectValue placeholder="All Severities" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Severities</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>

          <Select value={category} onValueChange={(v) => setCategory(v as AlertCategory | "all")}>
            <SelectTrigger className="w-[175px]">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="outbreak_threshold">Outbreak Threshold</SelectItem>
              <SelectItem value="forecast_surge">Forecast Surge</SelectItem>
              <SelectItem value="breeding_cluster">Breeding Cluster</SelectItem>
              <SelectItem value="cnn_high_confidence">CNN Photo Signal</SelectItem>
              <SelectItem value="weather_advisory">Monsoon Advisory</SelectItem>
            </SelectContent>
          </Select>

          <Select value={status} onValueChange={(v) => setStatus(v as AlertStatus | "all")}>
            <SelectTrigger className="w-[155px]">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="acknowledged">Acknowledged</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
            </SelectContent>
          </Select>

          <Select value={districtId} onValueChange={setDistrictId}>
            <SelectTrigger className="w-[155px]">
              <SelectValue placeholder="All Districts" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Districts</SelectItem>
              {DISTRICT_OPTIONS.map((d) => (
                <SelectItem key={d.id} value={d.id}>
                  {d.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {(search || severity !== "all" || category !== "all" || status !== "all" || districtId !== "all") ? (
            <Button type="button" variant="ghost" size="sm" onClick={resetFilters}>
              Reset
            </Button>
          ) : null}
        </CardContent>
      </Card>

      {isLoading ? (
        <div className="space-y-6">
          <LoadingCardsSkeleton count={4} />
          <TableSkeleton rows={5} />
        </div>
      ) : isError ? (
        <ErrorState message={error?.message} onRetry={() => refetch()} />
      ) : !data || data.length === 0 ? (
        <EmptyState
          title="No alerts match the current filters"
          description="Adjust severity, category, or status filters to inspect historical or active alerts."
          icon={Bell}
          actionLabel="Reset Filters"
          onAction={resetFilters}
        />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Critical Active" value={criticalActive} icon={ShieldAlert} tone="critical" />
            <StatCard label="High Priority Active" value={highActive} icon={Bell} tone="warning" />
            <StatCard label="Acknowledged" value={acknowledgedCount} tone="default" />
            <StatCard label="Resolved" value={resolvedCount} tone="teal" />
          </div>

          <div className="space-y-4">
            {data.map((alert) => {
              const sevMeta = getAlertSeverityMeta(alert.severity);
              return (
                <Card key={alert.id} className="overflow-hidden">
                  <div className="flex">
                    <div className={cn("w-1.5 shrink-0", sevMeta.barClass)} />
                    <CardContent className="flex-1 p-5 space-y-4">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-mono text-xs font-semibold text-muted-foreground">{alert.id}</span>
                            <AlertSeverityBadge severity={alert.severity} />
                            <AlertStatusBadge status={alert.status} />
                            <Badge variant="outline" className="text-[11px]">
                              {getAlertCategoryLabel(alert.category)}
                            </Badge>
                          </div>
                          <h2 className="text-base font-semibold text-foreground">{alert.title}</h2>
                          <p className="text-xs text-muted-foreground">
                            <Link href={`/forecast/${alert.districtId}`} className="font-semibold text-primary hover:underline">
                              {alert.districtName} District
                            </Link>
                            {alert.mohArea ? ` · ${alert.mohArea}` : ""} · Issued {formatDateTime(alert.issuedAt)}
                          </p>
                        </div>

                        <div className="rounded-md border bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800">
                          {alert.triggerMetric}
                        </div>
                      </div>

                      <p className="text-sm text-slate-700 leading-relaxed">{alert.message}</p>

                      {alert.recommendedActions.length > 0 ? (
                        <div className="rounded-md border bg-slate-50/60 p-3">
                          <p className="text-xs font-semibold text-slate-800 mb-1.5">Recommended Public Health Actions</p>
                          <ul className="space-y-1 text-xs text-slate-700">
                            {alert.recommendedActions.map((act) => (
                              <li key={act} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                                <span>{act}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-3">
                        <div className="text-xs text-muted-foreground">
                          {alert.status === "active" ? (
                            <span>Awaiting officer acknowledgment</span>
                          ) : (
                            <span>
                              {alertTriageCaption(alert)}
                              {alert.status === "acknowledged" && alert.acknowledgedAt
                                ? ` on ${formatDateTime(alert.acknowledgedAt)}`
                                : ""}
                              {alert.status === "resolved" && alert.resolvedAt
                                ? ` on ${formatDateTime(alert.resolvedAt)}`
                                : ""}
                              {alert.acknowledgedBy ? (
                                <>
                                  {" "}
                                  by <strong className="text-slate-700">{alert.acknowledgedBy}</strong>
                                </>
                              ) : null}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          {alert.status === "active" ? (
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              disabled={updateMutation.isPending}
                              onClick={() =>
                                updateMutation.mutate({
                                  id: alert.id,
                                  status: "acknowledged",
                                  acknowledgedBy: "Health Authority Officer",
                                })
                              }
                            >
                              {updateMutation.isPending ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Check className="h-3.5 w-3.5" />
                              )}
                              Acknowledge
                            </Button>
                          ) : null}

                          {alert.status !== "resolved" ? (
                            <Button
                              type="button"
                              size="sm"
                              disabled={updateMutation.isPending}
                              onClick={() =>
                                updateMutation.mutate({
                                  id: alert.id,
                                  status: "resolved",
                                  acknowledgedBy: "Health Authority Officer",
                                })
                              }
                            >
                              <CheckCheck className="h-3.5 w-3.5" />
                              Mark Resolved
                            </Button>
                          ) : (
                            <Button
                              type="button"
                              size="sm"
                              variant="ghost"
                              disabled={updateMutation.isPending}
                              onClick={() =>
                                updateMutation.mutate({
                                  id: alert.id,
                                  status: "active",
                                })
                              }
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                              Reopen
                            </Button>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

