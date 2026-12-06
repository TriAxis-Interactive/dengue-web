"use client";

import { Camera, Cpu, ShieldAlert } from "lucide-react";
import { MapSectionNav } from "@/components/maps/MapSectionNav";
import { DynamicCitizenReportsMap } from "@/components/maps/MapWrappers";
import { ErrorState, LoadingCardsSkeleton, PageHeader, StatCard } from "@/components/ui/state-views";
import { Skeleton } from "@/components/ui/skeleton";
import { useReports } from "@/lib/queries";

export default function CitizenReportsMapPage() {
  const { data, isLoading, isError, error, refetch } = useReports();

  const total = data?.length ?? 0;
  const cnnPos = data?.filter((r) => r.cnnAnalysis.isBreedingSiteDetected).length ?? 0;
  const pending = data?.filter((r) => r.status === "pending" || r.status === "under_review").length ?? 0;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Citizen Photo Reports Map"
        description="Geotagged citizen and volunteer photo submissions annotated with backend CNN screening confidence."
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
          <div className="grid gap-4 sm:grid-cols-3">
            <StatCard label="Geotagged Submissions" value={total} icon={Camera} />
            <StatCard
              label="CNN Breeding Positive"
              value={cnnPos}
              subtitle="Automated screening flagged"
              icon={Cpu}
              tone="warning"
            />
            <StatCard
              label="Pending Authority Review"
              value={pending}
              subtitle="Requires triage decision"
              icon={ShieldAlert}
              tone="critical"
            />
          </div>

          <DynamicCitizenReportsMap reports={data ?? []} />
        </>
      )}
    </div>
  );
}

