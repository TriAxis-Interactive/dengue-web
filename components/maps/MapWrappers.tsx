"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

function MapSkeleton({ height = "h-[540px]" }: { height?: string }) {
  return <Skeleton className={`w-full rounded-lg border ${height}`} />;
}

export const DynamicIncidentsForecastMap = dynamic(
  () => import("@/components/maps/IncidentsForecastMap").then((m) => m.IncidentsForecastMap),
  { ssr: false, loading: () => <MapSkeleton /> }
);

export const DynamicBreedingAreasMap = dynamic(
  () => import("@/components/maps/BreedingAreasMap").then((m) => m.BreedingAreasMap),
  { ssr: false, loading: () => <MapSkeleton /> }
);

export const DynamicCitizenReportsMap = dynamic(
  () => import("@/components/maps/CitizenReportsMap").then((m) => m.CitizenReportsMap),
  { ssr: false, loading: () => <MapSkeleton /> }
);

export const DynamicMiniLocationMap = dynamic(
  () => import("@/components/maps/MiniLocationMap").then((m) => m.MiniLocationMap),
  { ssr: false, loading: () => <MapSkeleton height="h-[230px]" /> }
);

