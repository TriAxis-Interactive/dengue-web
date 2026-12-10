"use client";

import { Activity, FlaskConical, ShieldAlert, TrendingUp } from "lucide-react";
import { MapSectionNav } from "@/components/maps/MapSectionNav";
import { DynamicIncidentsForecastMap } from "@/components/maps/MapWrappers";
import { ErrorState, LoadingCardsSkeleton, PageHeader, StatCard } from "@/components/ui/state-views";
import { Skeleton } from "@/components/ui/skeleton";
import { useForecasts } from "@/lib/queries";
import { formatDecimal, formatNumber } from "@/lib/utils";

export default function IncidentsMapPage() {
  const { data, isLoading, isError, error, refetch } = useForecasts();

  const totalPositive = data?.reduce((sum, d) => sum + d.positiveTestCases, 0) ?? 0;
  const totalTests = data?.reduce((sum, d) => sum + d.totalTestsConducted, 0) ?? 0;
  const totalPending = data?.reduce((sum, d) => sum + d.pendingTestResults, 0) ?? 0;
  const completedTests = Math.max(1, totalTests - totalPending);
  const positivityPct = Math.round((totalPositive / completedTests) * 1000) / 10;
  const total4w = data?.reduce((sum, d) => sum + d.predicted4WeekCases, 0) ?? 0;
  const criticalCount = data?.filter((d) => d.riskLevel === "very_high").length ?? 0;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Dengue Incidents & Forecast Map"
        description="Plain Sri Lanka map showing laboratory test cases, observed weekly burden, and 4-week forecasts across all 26 divisions (including Ampara and Kalmunai)."
      />

      <MapSectionNav />

      {isLoading ? (
        <div className="space-y-4">
          <LoadingCardsSkeleton count={4} />
          <Skeleton className="h-[580px] w-full rounded-lg" />
        </div>
      ) : isError ? (
        <ErrorState message={error?.message} onRetry={() => refetch()} />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              label="Positive Test Cases"
              value={formatNumber(totalPositive)}
              subtitle={`${formatDecimal(positivityPct)}% positivity rate`}
              icon={Activity}
              tone="critical"
            />
            <StatCard
              label="Total Tests Conducted"
              value={formatNumber(totalTests)}
              subtitle={`${formatNumber(totalPending)} pending results`}
              icon={FlaskConical}
            />
            <StatCard
              label="4-Week Predicted Total"
              value={formatNumber(total4w)}
              subtitle="Across 26 divisions"
              icon={TrendingUp}
              tone="teal"
            />
            <StatCard
              label="Critical Risk Divisions"
              value={`${criticalCount} / 26`}
              subtitle="Immediate intervention tier"
              icon={ShieldAlert}
              tone="warning"
            />
          </div>

          <DynamicIncidentsForecastMap districts={data ?? []} />
        </>
      )}
    </div>
  );
}
