"use client";

import { Bug, CheckCircle2, ShieldAlert } from "lucide-react";
import { MapSectionNav } from "@/components/maps/MapSectionNav";
import { DynamicBreedingAreasMap } from "@/components/maps/MapWrappers";
import { ErrorState, LoadingCardsSkeleton, PageHeader, StatCard } from "@/components/ui/state-views";
import { Skeleton } from "@/components/ui/skeleton";
import { isMockMode } from "@/lib/api";
import { useBreedingAreas } from "@/lib/queries";

export default function BreedingAreasMapPage() {
  const { data, isLoading, isError, error, refetch } = useBreedingAreas();

  const activeCount = data?.filter((a) => a.status === "active").length ?? 0;
  const treatmentCount = data?.filter((a) => a.status === "under_treatment").length ?? 0;
  const clearedCount = data?.filter((a) => a.status === "cleared").length ?? 0;
  const live = !isMockMode();

  return (
    <div className="space-y-5">
      <PageHeader
        title="Vector Breeding Areas Map"
        description="Geospatial hotspots of predicted and PHI-inspected mosquito breeding zones across Sri Lanka MOH divisions."
      />

      <MapSectionNav />

      {isLoading ? (
        <div className="space-y-4">
          <LoadingCardsSkeleton count={3} />
          <Skeleton className="h-[540px] w-full rounded-lg" />
        </div>
      ) : isError ? (
        <ErrorState message={error?.message} onRetry={() => refetch()} />
      ) : (
        <>
          <div className={`grid gap-4 ${live ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
            <StatCard
              label="Active Breeding Zones"
              value={activeCount}
              subtitle="Awaiting larvicide / clearing"
              icon={ShieldAlert}
              tone="critical"
            />
            {live ? null : (
            <StatCard
              label="Under Treatment"
              value={treatmentCount}
              subtitle="Larvicide / PHI sweep active"
              icon={Bug}
              tone="warning"
            />
            )}
            <StatCard
              label="Cleared & Verified"
              value={clearedCount}
              subtitle="Zero larvae on follow-up"
              icon={CheckCircle2}
              tone="teal"
            />
          </div>

          <DynamicBreedingAreasMap areas={data ?? []} liveFromReports={live} />
        </>
      )}
    </div>
  );
}

