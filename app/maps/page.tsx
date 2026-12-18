"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Activity, Camera, MapPin } from "lucide-react";
import { MapSectionNav } from "@/components/maps/MapSectionNav";
import {
  DynamicBreedingAreasMap,
  DynamicCitizenReportsMap,
  DynamicIncidentsForecastMap,
} from "@/components/maps/MapWrappers";
import { ErrorState, PageHeader } from "@/components/ui/state-views";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { isMockMode } from "@/lib/api";
import { useBreedingAreas, useForecasts, useReports } from "@/lib/queries";

function MapsHubContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialLayer = searchParams.get("layer") || "incidents";
  const [activeTab, setActiveTab] = React.useState(initialLayer);

  const forecastsQuery = useForecasts();
  const breedingQuery = useBreedingAreas();
  const reportsQuery = useReports();

  const handleTabChange = (val: string) => {
    setActiveTab(val);
    router.replace(`/maps?layer=${val}`, { scroll: false });
  };

  return (
    <div className="space-y-5">
      <PageHeader
        title="Sri Lanka GIS Surveillance Maps"
        description="Unified geospatial command view across dengue incidence forecasts, predicted breeding habitats, and citizen photo reports."
      />

      <MapSectionNav />

      <Tabs value={activeTab} onValueChange={handleTabChange}>
        <TabsList>
          <TabsTrigger value="incidents" className="gap-1.5">
            <Activity className="h-3.5 w-3.5" /> Incidents &amp; Forecast
          </TabsTrigger>
          <TabsTrigger value="breeding" className="gap-1.5">
            <MapPin className="h-3.5 w-3.5" /> Breeding Areas
          </TabsTrigger>
          <TabsTrigger value="reports" className="gap-1.5">
            <Camera className="h-3.5 w-3.5" /> Citizen Photo Reports
          </TabsTrigger>
        </TabsList>

        <TabsContent value="incidents">
          {forecastsQuery.isLoading ? (
            <Skeleton className="h-[540px] w-full rounded-lg" />
          ) : forecastsQuery.isError ? (
            <ErrorState message={forecastsQuery.error?.message} onRetry={() => forecastsQuery.refetch()} />
          ) : (
            <DynamicIncidentsForecastMap districts={forecastsQuery.data ?? []} />
          )}
        </TabsContent>

        <TabsContent value="breeding">
          {breedingQuery.isLoading ? (
            <Skeleton className="h-[540px] w-full rounded-lg" />
          ) : breedingQuery.isError ? (
            <ErrorState message={breedingQuery.error?.message} onRetry={() => breedingQuery.refetch()} />
          ) : (
            <DynamicBreedingAreasMap areas={breedingQuery.data ?? []} liveFromReports={!isMockMode()} />
          )}
        </TabsContent>

        <TabsContent value="reports">
          {reportsQuery.isLoading ? (
            <Skeleton className="h-[540px] w-full rounded-lg" />
          ) : reportsQuery.isError ? (
            <ErrorState message={reportsQuery.error?.message} onRetry={() => reportsQuery.refetch()} />
          ) : (
            <DynamicCitizenReportsMap reports={reportsQuery.data ?? []} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default function MapsHubPage() {
  return (
    <React.Suspense fallback={<Skeleton className="h-[620px] w-full rounded-lg" />}>
      <MapsHubContent />
    </React.Suspense>
  );
}

