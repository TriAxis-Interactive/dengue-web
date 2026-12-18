"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { Activity, ArrowLeft, Bell, Bug, Camera, CloudRain, Droplets, TrendingUp } from "lucide-react";
import { DistrictForecastChart } from "@/components/charts/DistrictForecastChart";
import { WeatherCorrelationChart } from "@/components/charts/WeatherCorrelationChart";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertSeverityBadge,
  ChartSkeleton,
  EmptyState,
  ErrorState,
  LoadingCardsSkeleton,
  PageHeader,
  ReportStatusBadge,
  RiskBadge,
  StatCard,
} from "@/components/ui/state-views";
import { isMockMode } from "@/lib/api";
import { useAlerts, useBreedingAreas, useDistrictForecast, useReports } from "@/lib/queries";
import { formatDateTime, formatDecimal, formatNumber, getHabitatLabel } from "@/lib/utils";

export default function DistrictForecastDetailPage() {
  const params = useParams<{ district: string }>();
  const districtSlug = params?.district ?? "";

  const forecastQuery = useDistrictForecast(districtSlug);
  const alertsQuery = useAlerts({ districtId: districtSlug });
  const breedingQuery = useBreedingAreas({ districtId: districtSlug });
  const reportsQuery = useReports({ districtId: districtSlug });

  const d = forecastQuery.data;

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-2 text-muted-foreground">
          <Link href="/forecast">
            <ArrowLeft className="h-4 w-4" /> Back to All Districts
          </Link>
        </Button>
      </div>

      {forecastQuery.isLoading ? (
        <div className="space-y-6">
          <LoadingCardsSkeleton count={4} />
          <ChartSkeleton height="h-[340px]" />
        </div>
      ) : forecastQuery.isError ? (
        <ErrorState
          title="Could not load district forecast"
          message={forecastQuery.error?.message}
          onRetry={() => forecastQuery.refetch()}
        />
      ) : !d ? (
        <EmptyState
          title="District not found"
          description={`No forecast data found for "${districtSlug}".`}
          actionLabel="Return to Forecast Overview"
        />
      ) : (
        <>
          <PageHeader
            title={`${d.name} District Forecast`}
            description={`${d.province} Province · Population ${formatNumber(d.population)} · ${d.mohDivisionsCount} MOH Divisions`}
            badge={<RiskBadge level={d.riskLevel} />}
            actions={
              <Badge variant="outline" className="bg-white text-xs">
                Updated {formatDateTime(d.lastUpdated)}
              </Badge>
            }
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Current Weekly Cases"
              value={formatNumber(d.currentWeeklyCases)}
              subtitle={`Prev week: ${formatNumber(d.previousWeeklyCases)}`}
              icon={Activity}
            />
            <StatCard
              label="4-Week Predicted Total"
              value={formatNumber(d.predicted4WeekCases)}
              deltaPct={d.trendPct}
              deltaLabel={`Next wk: ${formatNumber(d.predictedNextWeekCases)}`}
              icon={TrendingUp}
              tone="teal"
            />
            <StatCard
              label="Incidence Rate"
              value={`${formatDecimal(d.incidencePer100k)}`}
              subtitle="cases per 100,000 pop."
              tone="warning"
            />
            <StatCard
              label="7-Day Rainfall & Humidity"
              value={`${d.rainfall7dMm} mm`}
              subtitle={`Mean humidity ${d.humidityPct}%`}
              icon={CloudRain}
            />
          </div>

          <DistrictForecastChart districtName={d.name} series={d.series} />

          <WeatherCorrelationChart districtName={d.name} series={d.series} />

          {/* District Operational Context */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Alerts */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Bell className="h-4 w-4 text-red-600" />
                  District Alerts ({alertsQuery.data?.length ?? 0})
                </CardTitle>
                <CardDescription>Active and recent early-warning signals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {!alertsQuery.data || alertsQuery.data.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No alerts recorded for {d.name}.</p>
                ) : (
                  alertsQuery.data.slice(0, 4).map((a) => (
                    <div key={a.id} className="rounded-md border p-2.5 text-xs space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <AlertSeverityBadge severity={a.severity} />
                        <span className="text-[11px] capitalize text-muted-foreground">{a.status}</span>
                      </div>
                      <p className="font-semibold text-foreground">{a.title}</p>
                      <p className="text-[11px] text-muted-foreground">{a.triggerMetric}</p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Breeding Areas */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Bug className="h-4 w-4 text-orange-600" />
                  Breeding Hotspots ({breedingQuery.data?.length ?? 0})
                </CardTitle>
                <CardDescription>Known vector zones in {d.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {!breedingQuery.data || breedingQuery.data.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No mapped hotspots in {d.name}.</p>
                ) : (
                  breedingQuery.data.map((b) => (
                    <div key={b.id} className="rounded-md border p-2.5 text-xs space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-foreground">{b.name}</span>
                        <span className="font-mono text-[11px] font-semibold text-orange-700">
                          {b.riskScore}/100
                        </span>
                      </div>
                      {isMockMode() ? (
                      <>
                      <p className="text-[11px] text-muted-foreground">
                        {b.mohArea} · {getHabitatLabel(b.habitatType)}
                      </p>
                      <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                        <Droplets className="h-3 w-3" /> Larval Index: {b.larvalIndex}
                      </p>
                      </>
                      ) : (
                      <p className="text-[11px] text-muted-foreground">
                        {b.status} · CNN risk {b.riskLevel}
                      </p>
                      )}
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Citizen Reports */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Camera className="h-4 w-4 text-sky-700" />
                  Citizen Reports ({reportsQuery.data?.length ?? 0})
                </CardTitle>
                <CardDescription>Recent field photos from {d.name}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {!reportsQuery.data || reportsQuery.data.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No citizen photo reports in {d.name}.</p>
                ) : (
                  reportsQuery.data.slice(0, 4).map((r) => (
                    <Link
                      key={r.id}
                      href={`/reports/${r.id}`}
                      className="block rounded-md border p-2.5 text-xs transition-colors hover:bg-slate-50 space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono font-semibold text-primary">{r.id}</span>
                        <ReportStatusBadge status={r.status} />
                      </div>
                      <p className="font-medium text-foreground line-clamp-1">{r.title}</p>
                      <p className="text-[11px] text-muted-foreground">
                        CNN: {r.cnnAnalysis.predictedClass} ({Math.round(r.cnnAnalysis.confidence * 100)}%)
                      </p>
                    </Link>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}

