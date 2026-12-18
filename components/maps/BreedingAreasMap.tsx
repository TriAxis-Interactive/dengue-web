"use client";

import * as React from "react";
import Link from "next/link";
import L from "leaflet";
import { ArrowRight, Bug, CalendarClock, MapPin } from "lucide-react";
import { LeafletBaseMap } from "@/components/maps/LeafletBaseMap";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState, RiskBadge } from "@/components/ui/state-views";
import { DISTRICT_OPTIONS } from "@/lib/mock-data";
import { breedingMapTooltipLine } from "@/lib/report-map";
import { formatDateTime, getHabitatLabel, getRiskMeta } from "@/lib/utils";
import type { BreedingArea, BreedingAreaStatus, HabitatType } from "@/types";

const HABITAT_OPTIONS: { value: HabitatType; label: string }[] = [
  { value: "stagnant_water", label: "Stagnant Water Pool" },
  { value: "construction_site", label: "Construction Site" },
  { value: "blocked_drain", label: "Blocked Storm Drain" },
  { value: "discarded_containers", label: "Discarded Containers" },
  { value: "tire_dump", label: "Discarded Tire Dump" },
  { value: "marsh_vegetation", label: "Peri-Urban Marsh" },
];

export function BreedingAreasMap({
  areas,
  liveFromReports = false,
}: {
  areas: BreedingArea[];
  liveFromReports?: boolean;
}) {
  const [districtId, setDistrictId] = React.useState<string>("all");
  const [habitat, setHabitat] = React.useState<string>("all");
  const [status, setStatus] = React.useState<string>("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(areas[0]?.id ?? null);

  const mapRef = React.useRef<L.Map | null>(null);
  const layerGroupRef = React.useRef<L.LayerGroup | null>(null);

  const filteredAreas = React.useMemo(
    () =>
      areas.filter((a) => {
        if (districtId !== "all" && a.districtId !== districtId) return false;
        if (habitat !== "all" && a.habitatType !== habitat) return false;
        if (status !== "all" && a.status !== status) return false;
        return true;
      }),
    [areas, districtId, habitat, status]
  );

  const selectedArea = React.useMemo(
    () => filteredAreas.find((a) => a.id === selectedId) ?? filteredAreas[0] ?? null,
    [filteredAreas, selectedId]
  );

  const renderOverlays = React.useCallback(
    (map: L.Map, group: L.LayerGroup) => {
      group.clearLayers();
      filteredAreas.forEach((area) => {
        const meta = getRiskMeta(area.riskLevel);
        const isSelected = selectedArea?.id === area.id;

        const zoneColor = area.status === "cleared" ? "#059669" : meta.fill;
        const zoneBorder = area.status === "cleared" ? "#047857" : meta.color;

        const radiusCircle = L.circle([area.lat, area.lng], {
          radius: area.radiusMeters * 3,
          color: isSelected ? "#0F172A" : zoneBorder,
          weight: isSelected ? 2.5 : 1.25,
          dashArray: area.status === "cleared" ? "4 4" : undefined,
          fillColor: zoneColor,
          fillOpacity: area.status === "cleared" ? 0.16 : 0.28,
        });

        const pin = L.circleMarker([area.lat, area.lng], {
          radius: isSelected ? 8 : 6,
          color: "#FFFFFF",
          weight: 2,
          fillColor: zoneBorder,
          fillOpacity: 1,
        });

        const tooltipHtml = `<div style="font-weight:600;color:#0F172A">${area.name}</div>
          <div style="font-size:11px;color:#475569">${breedingMapTooltipLine(area, Boolean(liveFromReports))}</div>`;

        radiusCircle.bindTooltip(tooltipHtml, { direction: "top" });
        pin.bindTooltip(tooltipHtml, { direction: "top" });

        const selectHandler = () => {
          setSelectedId(area.id);
          map.setView([area.lat, area.lng], Math.max(map.getZoom(), 11), { animate: true });
        };

        radiusCircle.on("click", selectHandler);
        pin.on("click", selectHandler);

        radiusCircle.addTo(group);
        pin.addTo(group);
      });
    },
    [filteredAreas, selectedArea?.id]
  );

  const handleMapReady = React.useCallback(
    (map: L.Map, group: L.LayerGroup) => {
      mapRef.current = map;
      layerGroupRef.current = group;
      renderOverlays(map, group);
    },
    [renderOverlays]
  );

  React.useEffect(() => {
    if (mapRef.current && layerGroupRef.current) {
      renderOverlays(mapRef.current, layerGroupRef.current);
    }
  }, [renderOverlays]);

  const statusBadge = (s: BreedingAreaStatus) => {
    if (s === "cleared") return <Badge className="border-emerald-200 bg-emerald-50 text-emerald-800">Cleared</Badge>;
    if (s === "under_treatment")
      return <Badge className="border-sky-200 bg-sky-50 text-sky-800">Under Treatment</Badge>;
    return <Badge className="border-red-200 bg-red-50 text-red-800">Active Hazard</Badge>;
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <Select value={districtId} onValueChange={setDistrictId}>
            <SelectTrigger className="w-[180px] h-8 text-xs">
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

          {liveFromReports ? null : (
          <Select value={habitat} onValueChange={setHabitat}>
            <SelectTrigger className="w-[190px] h-8 text-xs">
              <SelectValue placeholder="All Habitat Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Habitat Types</SelectItem>
              {HABITAT_OPTIONS.map((h) => (
                <SelectItem key={h.value} value={h.value}>
                  {h.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          )}

          <Select value={status} onValueChange={setStatus}>
            <SelectTrigger className="w-[165px] h-8 text-xs">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="active">Active Hazard</SelectItem>
              {liveFromReports ? null : <SelectItem value="under_treatment">Under Treatment</SelectItem>}
              <SelectItem value="cleared">Cleared</SelectItem>
            </SelectContent>
          </Select>

          {(districtId !== "all" || habitat !== "all" || status !== "all") ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setDistrictId("all");
                setHabitat("all");
                setStatus("all");
              }}
            >
              Reset
            </Button>
          ) : null}
        </CardContent>
      </Card>

      {filteredAreas.length === 0 ? (
        <EmptyState
          title="No breeding areas match your filter criteria"
          description={
            liveFromReports
              ? "Try clearing the district or status filter."
              : "Try clearing the district, habitat type, or status filter."
          }
          actionLabel="Reset Filters"
          onAction={() => {
            setDistrictId("all");
            setHabitat("all");
            setStatus("all");
          }}
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <LeafletBaseMap heightClass="h-[540px]" onMapReady={handleMapReady}>
              <div className="absolute bottom-3 left-3 z-[400] rounded-lg border bg-white/95 p-3 shadow-sm backdrop-blur">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                  Breeding Zone Risk
                </p>
                <div className="mt-1.5 flex flex-wrap gap-3 text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Critical
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-orange-500" /> High
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500" /> Moderate
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" /> Cleared
                  </span>
                </div>
              </div>
            </LeafletBaseMap>
          </div>

          <div className="lg:col-span-4 space-y-4">
            {selectedArea ? (
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-semibold text-muted-foreground">{selectedArea.id}</span>
                    {statusBadge(selectedArea.status)}
                  </div>
                  <CardTitle className="text-base leading-snug">{selectedArea.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {selectedArea.districtName} · {selectedArea.mohArea}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-md border bg-slate-50 p-2">
                      <p className="text-[10px] font-medium uppercase text-muted-foreground">Risk Score</p>
                      <p className="mt-0.5 text-lg font-bold tabular-nums">{selectedArea.riskScore}</p>
                    </div>
                    {liveFromReports ? null : (
                    <div className="rounded-md border bg-slate-50 p-2">
                      <p className="text-[10px] font-medium uppercase text-muted-foreground">Larval Index</p>
                      <p className="mt-0.5 text-lg font-bold tabular-nums">{selectedArea.larvalIndex}</p>
                    </div>
                    )}
                    <div className="rounded-md border bg-slate-50 p-2">
                      <p className="text-[10px] font-medium uppercase text-muted-foreground">Reports</p>
                      <p className="mt-0.5 text-lg font-bold tabular-nums">{selectedArea.nearbyReportsCount}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <RiskBadge level={selectedArea.riskLevel} />
                    {liveFromReports ? null : (
                    <Badge variant="outline">
                      <Bug className="h-3 w-3" /> {getHabitatLabel(selectedArea.habitatType)}
                    </Badge>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-foreground">Contributing Factors</p>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {selectedArea.contributingFactors.map((factor) => (
                        <li key={factor} className="flex items-start gap-1.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{factor}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="rounded-md bg-slate-50 p-2.5 text-xs text-slate-700">{selectedArea.notes}</p>

                  <div className="flex items-center justify-between border-t pt-3 text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <CalendarClock className="h-3.5 w-3.5" />
                      {formatDateTime(selectedArea.lastInspectedAt)}
                    </span>
                    <Button asChild variant="outline" size="sm">
                      <Link href={`/forecast/${selectedArea.districtId}`}>
                        District View <ArrowRight className="h-3 w-3" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : null}

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Breeding Hotspots ({filteredAreas.length})</CardTitle>
              </CardHeader>
              <CardContent className="max-h-[195px] space-y-1.5 overflow-y-auto pr-2">
                {filteredAreas.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(a.id);
                      mapRef.current?.setView([a.lat, a.lng], 11, { animate: true });
                    }}
                    className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                      selectedArea?.id === a.id ? "border-primary bg-primary/5 font-semibold" : "hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      <span className="truncate">{a.name}</span>
                    </span>
                    <span className="ml-2 shrink-0 tabular-nums text-muted-foreground">{a.riskScore}/100</span>
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}

