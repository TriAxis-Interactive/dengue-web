"use client";

import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Bell,
  BookOpen,
  Camera,
  Check,
  Map as MapIcon,
  MapPin,
  ShieldAlert,
  TrendingUp,
} from "lucide-react";
import { NationalTrendChart } from "@/components/charts/NationalTrendChart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertSeverityBadge,
  ChartSkeleton,
  ErrorState,
  LoadingCardsSkeleton,
  PageHeader,
  ReportStatusBadge,
  RiskBadge,
  StatCard,
  TableSkeleton,
} from "@/components/ui/state-views";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useDashboardSummary, useUpdateAlertStatus } from "@/lib/queries";
import { formatDateTime, formatDecimal, formatNumber, formatRelativeTime, formatSignedPercent } from "@/lib/utils";

export default function DashboardPage() {
  const { data, isLoading, isError, error, refetch } = useDashboardSummary();
  const acknowledgeMutation = useUpdateAlertStatus();

  return (
    <div className="space-y-6">
      <PageHeader
        title="National Dengue Surveillance Dashboard"
        description="Real-time epidemiological risk, 4-week ML forecasts, vector breeding alerts, and citizen photo triage across Sri Lanka."
        badge={
          data ? (
            <Badge variant="outline" className="bg-white text-xs font-medium">
              Synced {formatDateTime(data.lastSyncedAt)}
            </Badge>
          ) : null
        }
        actions={
          <>
            <Button asChild variant="outline" size="sm">
              <Link href="/guide">
                <BookOpen className="h-4 w-4" /> Dengue Guide
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <Link href="/maps/incidents">
                <MapIcon className="h-4 w-4" /> Surveillance Maps
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/forecast">
                <TrendingUp className="h-4 w-4" /> District Forecasts
              </Link>
            </Button>
          </>
        }
      />

      {isLoading ? (
        <div className="space-y-6">
          <LoadingCardsSkeleton count={4} />
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <ChartSkeleton />
            </div>
            <div className="lg:col-span-4">
              <TableSkeleton rows={4} />
            </div>
          </div>
        </div>
      ) : isError ? (
        <ErrorState message={error?.message} onRetry={() => refetch()} />
      ) : data ? (
        <>
          {/* KPI Summary Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="National Weekly Cases"
              value={formatNumber(data.nationalWeeklyCases)}
              deltaPct={data.weeklyCasesChangePct}
              deltaLabel="vs previous week"
              icon={Activity}
              tone="default"
            />
            <StatCard
              label="4-Week Predicted Burden"
              value={formatNumber(data.predicted4WeekNationalCases)}
              deltaPct={data.predictedChangePct}
              deltaLabel="next-week trajectory"
              icon={TrendingUp}
              tone="teal"
            />
            <StatCard
              label="High & Critical Divisions"
              value={`${data.highRiskDistrictsCount} / 26`}
              subtitle={`${data.criticalDistrictsCount} critical tier`}
              icon={ShieldAlert}
              tone="critical"
            />
            <StatCard
              label="Pending Photo Reports"
              value={formatNumber(data.pendingReportsCount)}
              subtitle={`${data.cnnFlaggedReportsCount} CNN positive total`}
              icon={Camera}
              tone="warning"
            />
          </div>

          {/* Primary Chart + Active Alerts Panel */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <NationalTrendChart series={data.nationalSeries} />
            </div>

            <Card className="lg:col-span-4 flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-4 w-4 text-red-600" />
                      Priority Alerts
                    </CardTitle>
                    <CardDescription>
                      {data.activeAlertsCount} active ({data.criticalAlertsCount} critical)
                    </CardDescription>
                  </div>
                  <Button asChild variant="ghost" size="sm">
                    <Link href="/alerts">
                      All Alerts <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 space-y-3">
                {data.recentAlerts.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    No active alerts requiring action.
                  </p>
                ) : (
                  data.recentAlerts.map((alert) => (
                    <div key={alert.id} className="rounded-lg border bg-slate-50/70 p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <AlertSeverityBadge severity={alert.severity} />
                        <span className="text-[11px] text-muted-foreground">
                          {formatRelativeTime(alert.issuedAt)}
                        </span>
                      </div>
                      <p className="text-xs font-semibold leading-snug text-foreground">{alert.title}</p>
                      <div className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground">
                        <span>
                          {alert.districtName}
                          {alert.mohArea ? ` · ${alert.mohArea}` : ""}
                        </span>
                        {alert.status === "active" ? (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="h-6 px-2 text-[11px]"
                            disabled={acknowledgeMutation.isPending}
                            onClick={() =>
                              acknowledgeMutation.mutate({ id: alert.id, status: "acknowledged" })
                            }
                          >
                            <Check className="h-3 w-3" /> Acknowledge
                          </Button>
                        ) : (
                          <span className="font-medium text-sky-700">Acknowledged</span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </div>

          {/* District Risk Watchlist + Recent Citizen Reports */}
          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="lg:col-span-7">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <CardTitle>High-Burden Districts Watchlist</CardTitle>
                    <CardDescription>Top districts by current weekly cases and 1-week forecast trend</CardDescription>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/forecast">
                      All 26 Divisions <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>District</TableHead>
                      <TableHead className="text-right">Observed</TableHead>
                      <TableHead className="text-right">Next Wk</TableHead>
                      <TableHead className="text-right">Incidence / 100k</TableHead>
                      <TableHead className="text-right">Trend</TableHead>
                      <TableHead>Risk</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.topRiskDistricts.map((d) => (
                      <TableRow key={d.id}>
                        <TableCell>
                          <Link
                            href={`/forecast/${d.id}`}
                            className="font-semibold text-primary hover:underline"
                          >
                            {d.name}
                          </Link>
                          <p className="text-[11px] text-muted-foreground">{d.province}</p>
                        </TableCell>
                        <TableCell className="text-right font-medium tabular-nums">
                          {formatNumber(d.currentWeeklyCases)}
                        </TableCell>
                        <TableCell className="text-right font-medium tabular-nums text-orange-700">
                          {formatNumber(d.predictedNextWeekCases)}
                        </TableCell>
                        <TableCell className="text-right tabular-nums">
                          {formatDecimal(d.incidencePer100k)}
                        </TableCell>
                        <TableCell className="text-right font-semibold tabular-nums">
                          {formatSignedPercent(d.trendPct)}
                        </TableCell>
                        <TableCell>
                          <RiskBadge level={d.riskLevel} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="lg:col-span-5">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <CardTitle>Recent Citizen Photo Reports</CardTitle>
                    <CardDescription>Latest field submissions screened by backend CNN</CardDescription>
                  </div>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/reports">
                      Review Queue <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.recentReports.map((report) => (
                  <Link
                    key={report.id}
                    href={`/reports/${report.id}`}
                    className="flex items-start gap-3 rounded-lg border p-2.5 transition-colors hover:bg-slate-50"
                  >
                    <img
                      src={report.photoUrl}
                      alt={report.title}
                      className="h-16 w-24 shrink-0 rounded object-cover border bg-slate-100"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold text-primary">{report.id}</span>
                        <ReportStatusBadge status={report.status} />
                      </div>
                      <p className="truncate text-xs font-semibold text-foreground">{report.title}</p>
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-muted-foreground">
                        <span>
                          {report.districtName} · {report.mohArea}
                        </span>
                        <span className="font-semibold text-red-700 tabular-nums">
                          CNN {Math.round(report.cnnAnalysis.confidence * 100)}%
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* 3 Maps Quick Launch */}
          <div className="grid gap-4 md:grid-cols-3">
            <Link href="/maps/incidents" className="group">
              <Card className="h-full transition-colors group-hover:border-primary/50">
                <CardContent className="flex items-start gap-3.5 p-5">
                  <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                    <Activity className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold group-hover:text-primary">
                      Incidents &amp; Forecast Map
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Test cases, observed burden, 4-week predictions, and incidence rates across all 26 divisions.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/maps/breeding" className="group">
              <Card className="h-full transition-colors group-hover:border-primary/50">
                <CardContent className="flex items-start gap-3.5 p-5">
                  <div className="rounded-lg bg-orange-100 p-2.5 text-orange-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold group-hover:text-primary">
                      Breeding Areas Map
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Predicted and PHI-verified vector habitats, larval indices, and treatment zones.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>

            <Link href="/maps/reports" className="group">
              <Card className="h-full transition-colors group-hover:border-primary/50">
                <CardContent className="flex items-start gap-3.5 p-5">
                  <div className="rounded-lg bg-sky-100 p-2.5 text-sky-700">
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold group-hover:text-primary">
                      Citizen Photo Reports Map
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Geotagged citizen submissions color-coded by verification status and CNN confidence.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          </div>
        </>
      ) : null}
    </div>
  );
}

