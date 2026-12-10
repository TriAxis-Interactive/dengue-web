"use client";

import * as React from "react";
import Link from "next/link";
import L from "leaflet";
import { ArrowLeft, ArrowRight, Building2, CloudRain, Droplets, FlaskConical, Search, TrendingUp } from "lucide-react";
import { LeafletBaseMap } from "@/components/maps/LeafletBaseMap";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState, RiskBadge } from "@/components/ui/state-views";
import { SRI_LANKA_PROVINCES } from "@/lib/mock-data";
import sriLankaRdhsRaw from "@/lib/sri-lanka-rdhs.json";
import { formatDecimal, formatNumber, formatSignedPercent, getRiskMeta } from "@/lib/utils";
import type { DistrictForecast, Province, RiskLevel } from "@/types";

type MetricMode = "tests" | "current" | "forecast4w" | "incidence";

interface DivisionGeoProperties {
  id: string;
  name: string;
}

const DIVISION_GEOJSON = sriLankaRdhsRaw as unknown as GeoJSON.FeatureCollection<
  GeoJSON.Polygon | GeoJSON.MultiPolygon,
  DivisionGeoProperties
>;

const FEATURE_BY_ID = new Map<
  string,
  GeoJSON.Feature<GeoJSON.Polygon | GeoJSON.MultiPolygon, DivisionGeoProperties>
>(DIVISION_GEOJSON.features.map((f) => [f.properties.id, f]));

export function IncidentsForecastMap({ districts }: { districts: DistrictForecast[] }) {
  const [metric, setMetric] = React.useState<MetricMode>("tests");
  const [search, setSearch] = React.useState("");
  const [province, setProvince] = React.useState<string>("all");
  const [riskFilter, setRiskFilter] = React.useState<RiskLevel | "all">("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(districts[0]?.id ?? null);
  const [focusedId, setFocusedId] = React.useState<string | null>(null);

  const mapRef = React.useRef<L.Map | null>(null);
  const layerGroupRef = React.useRef<L.LayerGroup | null>(null);

  const filteredDistricts = React.useMemo(
    () =>
      districts.filter((d) => {
        if (province !== "all" && d.province !== province) return false;
        if (riskFilter !== "all" && d.riskLevel !== riskFilter) return false;
        if (search.trim()) {
          const q = search.trim().toLowerCase();
          if (!d.name.toLowerCase().includes(q) && !d.province.toLowerCase().includes(q)) return false;
        }
        return true;
      }),
    [districts, province, riskFilter, search]
  );

  React.useEffect(() => {
    if (focusedId && !filteredDistricts.some((d) => d.id === focusedId)) {
      setFocusedId(null);
    }
  }, [filteredDistricts, focusedId]);

  const focusedDistrict = React.useMemo(
    () => (focusedId ? filteredDistricts.find((d) => d.id === focusedId) ?? null : null),
    [filteredDistricts, focusedId]
  );

  const selectedDistrict = React.useMemo(
    () =>
      focusedDistrict ??
      filteredDistricts.find((d) => d.id === selectedId) ??
      filteredDistricts[0] ??
      null,
    [filteredDistricts, focusedDistrict, selectedId]
  );

  const groupedByProvince = React.useMemo(() => {
    const groups: { province: Province; items: DistrictForecast[] }[] = [];
    for (const prov of SRI_LANKA_PROVINCES) {
      const items = filteredDistricts
        .filter((d) => d.province === prov)
        .sort((a, b) => a.order - b.order);
      if (items.length > 0) {
        groups.push({ province: prov, items });
      }
    }
    return groups;
  }, [filteredDistricts]);

  const getMetricLabel = React.useCallback(
    (d: DistrictForecast) => {
      if (metric === "tests") {
        return `${formatNumber(d.positiveTestCases)} positive / ${formatNumber(d.totalTestsConducted)} tests (${formatDecimal(d.positivityRatePct)}%)`;
      }
      if (metric === "current") return `${formatNumber(d.currentWeeklyCases)} cases / wk`;
      if (metric === "forecast4w") return `${formatNumber(d.predicted4WeekCases)} 4-wk forecast`;
      return `${formatDecimal(d.incidencePer100k)} per 100k`;
    },
    [metric]
  );

  const getCompactMetricText = (d: DistrictForecast) => {
    if (metric === "tests") return `${formatNumber(d.positiveTestCases)} pos.`;
    if (metric === "current") return formatNumber(d.currentWeeklyCases);
    if (metric === "forecast4w") return formatNumber(d.predicted4WeekCases);
    return `${formatDecimal(d.incidencePer100k)}`;
  };

  const renderPolygons = React.useCallback(
    (map: L.Map, group: L.LayerGroup) => {
      group.clearLayers();

      if (focusedDistrict) {
        const feature = FEATURE_BY_ID.get(focusedDistrict.id);
        if (feature) {
          const meta = getRiskMeta(focusedDistrict.riskLevel);
          const districtLayer = L.geoJSON(feature, {
            style: {
              color: meta.color,
              weight: 2.75,
              fillColor: meta.fill,
              fillOpacity: 0.42,
            },
          });

          districtLayer.bindTooltip(
            `<div style="font-weight:600;color:#0F172A">${focusedDistrict.name} (${focusedDistrict.province})</div>
             <div style="font-size:11px;color:#475569">${getMetricLabel(focusedDistrict)} · ${meta.label} Risk</div>`,
            { sticky: true, direction: "top" }
          );

          districtLayer.addTo(group);

          const bounds = districtLayer.getBounds();
          if (bounds.isValid()) {
            const center = bounds.getCenter();
            const labelIcon = L.divIcon({
              className: "",
              iconSize: [180, 44],
              iconAnchor: [90, 22],
              html: `<div style="text-align:center;pointer-events:none;background:rgba(255,255,255,0.92);border:1px solid #CBD5E1;border-radius:6px;padding:3px 8px;box-shadow:0 2px 6px rgba(15,23,42,0.12);">
                <div style="font-size:12px;font-weight:700;color:#0F172A;line-height:1.2;">${focusedDistrict.name}</div>
                <div style="font-size:10px;font-weight:600;color:#B91C1C;line-height:1.2;">${formatNumber(focusedDistrict.positiveTestCases)} positive / ${formatNumber(focusedDistrict.totalTestsConducted)} tests</div>
              </div>`,
            });
            L.marker(center, { icon: labelIcon, interactive: false }).addTo(group);

            map.setMaxBounds(bounds.pad(0.25));
            const targetZoom = Math.min(12, map.getBoundsZoom(bounds, false, L.point(32, 32)));
            map.setMinZoom(Math.max(8, targetZoom - 1));
            map.fitBounds(bounds, { padding: [32, 32], maxZoom: 12, animate: true });
          }
          return;
        }
      }

      // Full Sri Lanka plain map mode (all visible divisions)
      map.setMinZoom(7);
      const combinedBounds = L.latLngBounds([]);

      filteredDistricts.forEach((d) => {
        const feature = FEATURE_BY_ID.get(d.id);
        if (!feature) return;

        const meta = getRiskMeta(d.riskLevel);
        const isSelected = selectedDistrict?.id === d.id;

        const polyLayer = L.geoJSON(feature, {
          style: {
            color: isSelected ? "#0F172A" : "#FFFFFF",
            weight: isSelected ? 2.5 : 1.35,
            fillColor: meta.fill,
            fillOpacity: isSelected ? 0.8 : 0.62,
          },
        });

        polyLayer.bindTooltip(
          `<div style="font-weight:600;color:#0F172A">${d.order}. ${d.name} (${d.province})</div>
           <div style="font-size:11px;color:#475569">${getMetricLabel(d)} · ${meta.label} Risk</div>`,
          { sticky: true, direction: "top" }
        );

        polyLayer.on("mouseover", () => {
          polyLayer.setStyle({ weight: 2.75, color: "#0F172A", fillOpacity: 0.82 });
        });

        polyLayer.on("mouseout", () => {
          polyLayer.setStyle({
            color: isSelected ? "#0F172A" : "#FFFFFF",
            weight: isSelected ? 2.5 : 1.35,
            fillOpacity: isSelected ? 0.8 : 0.62,
          });
        });

        polyLayer.on("click", () => {
          setSelectedId(d.id);
          setFocusedId(d.id);
        });

        polyLayer.addTo(group);

        const layerBounds = polyLayer.getBounds();
        if (layerBounds.isValid()) {
          combinedBounds.extend(layerBounds);
        }
      });

      if (combinedBounds.isValid()) {
        map.setMaxBounds(combinedBounds.pad(0.25));
        map.fitBounds(combinedBounds, { padding: [16, 16], animate: true });
      }
    },
    [filteredDistricts, focusedDistrict, getMetricLabel, selectedDistrict?.id]
  );

  const handleMapReady = React.useCallback(
    (map: L.Map, group: L.LayerGroup) => {
      mapRef.current = map;
      layerGroupRef.current = group;
      renderPolygons(map, group);
    },
    [renderPolygons]
  );

  React.useEffect(() => {
    if (mapRef.current && layerGroupRef.current) {
      renderPolygons(mapRef.current, layerGroupRef.current);
    }
  }, [renderPolygons]);

  const handleExitIsolation = React.useCallback(() => {
    setFocusedId(null);
  }, []);

  const resetFilters = () => {
    setSearch("");
    setProvince("all");
    setRiskFilter("all");
    setFocusedId(null);
  };

  return (
    <div className="space-y-4">
      {/* Filter & Metric Toolbar */}
      <Card>
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Layer Metric:</span>
            {(
              [
                { id: "tests", label: "Test Cases" },
                { id: "current", label: "Current Weekly Cases" },
                { id: "forecast4w", label: "4-Week Forecast" },
                { id: "incidence", label: "Incidence / 100k" },
              ] as const
            ).map((m) => (
              <Button
                key={m.id}
                type="button"
                size="sm"
                variant={metric === m.id ? "default" : "outline"}
                onClick={() => setMetric(m.id)}
              >
                {m.label}
              </Button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-[175px]">
              <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search division..."
                className="h-8 pl-8 text-xs"
              />
            </div>

            <Select value={province} onValueChange={setProvince}>
              <SelectTrigger className="w-[165px] h-8 text-xs">
                <SelectValue placeholder="All Provinces" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All 9 Provinces</SelectItem>
                {SRI_LANKA_PROVINCES.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p} Province
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={riskFilter} onValueChange={(v) => setRiskFilter(v as RiskLevel | "all")}>
              <SelectTrigger className="w-[140px] h-8 text-xs">
                <SelectValue placeholder="All Risk Tiers" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk Tiers</SelectItem>
                <SelectItem value="very_high">Very high risk</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
                <SelectItem value="moderate">Moderate Risk</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {filteredDistricts.length === 0 ? (
        <EmptyState
          title="No divisions match the selected filters"
          description="Adjust the search, province, or risk tier filter to display Sri Lanka divisions."
          actionLabel="Reset Filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <LeafletBaseMap
              heightClass="h-[580px]"
              showBaseOutline={false}
              onMapReady={handleMapReady}
              onResetView={handleExitIsolation}
            >
              {/* Single-division isolation banner */}
              {focusedDistrict ? (
                <div className="absolute left-12 top-3 z-[400] flex flex-wrap items-center gap-2 rounded-lg border bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur">
                  <span className="text-xs font-semibold text-slate-800">
                    Showing only: {focusedDistrict.name}
                  </span>
                  <Button
                    type="button"
                    size="sm"
                    variant="default"
                    className="h-7 px-2.5 text-xs"
                    onClick={handleExitIsolation}
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Show All Sri Lanka
                  </Button>
                </div>
              ) : null}

              {/* Legend */}
              <div className="absolute bottom-3 left-3 z-[400] rounded-lg border bg-white/95 p-3 shadow-sm backdrop-blur">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                  Division Risk Tier
                </p>
                <div className="mt-1.5 grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                  {(["very_high", "high", "moderate", "low"] as const).map((tier) => {
                    const meta = getRiskMeta(tier);
                    return (
                      <div key={tier} className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: meta.fill }} />
                        <span className="text-slate-700">{meta.label}</span>
                      </div>
                    );
                  })}
                </div>
                <p className="mt-1.5 text-[10px] text-muted-foreground">
                  {focusedDistrict
                    ? "Isolated view. Click Show All Sri Lanka to return."
                    : "Plain Sri Lanka map across all 26 divisions (incl. Ampara & Kalmunai). Click any division to isolate."}
                </p>
              </div>
            </LeafletBaseMap>
          </div>

          <div className="lg:col-span-4 space-y-4">
            {selectedDistrict ? (
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">
                        #{selectedDistrict.order} · {selectedDistrict.province} Province ·{" "}
                        {selectedDistrict.mohDivisionsCount} MOH Divisions
                      </p>
                      <CardTitle className="mt-1 text-lg">{selectedDistrict.name}</CardTitle>
                    </div>
                    <RiskBadge level={selectedDistrict.riskLevel} />
                  </div>
                </CardHeader>
                <CardContent className="space-y-3.5">
                  {/* Test Cases + Forecast KPI Grid */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-md border bg-slate-50/70 p-2.5">
                      <p className="text-[11px] font-medium text-muted-foreground">Positive Test Cases</p>
                      <p className="mt-0.5 text-xl font-bold tabular-nums text-red-700">
                        {formatNumber(selectedDistrict.positiveTestCases)}
                      </p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        {formatNumber(selectedDistrict.totalTestsConducted)} tests ·{" "}
                        {formatDecimal(selectedDistrict.positivityRatePct)}% pos.
                      </p>
                    </div>
                    <div className="rounded-md border bg-slate-50/70 p-2.5">
                      <p className="text-[11px] font-medium text-muted-foreground">4-Week Forecast</p>
                      <p className="mt-0.5 text-xl font-bold tabular-nums text-orange-700">
                        {formatNumber(selectedDistrict.predicted4WeekCases)}
                      </p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        Next wk: {formatNumber(selectedDistrict.predictedNextWeekCases)}
                      </p>
                    </div>
                  </div>

                  {/* Assay breakdown */}
                  <div className="space-y-2 rounded-md border p-3 text-xs">
                    <p className="font-semibold text-slate-800 flex items-center gap-1.5">
                      <FlaskConical className="h-3.5 w-3.5 text-primary" /> Laboratory Test Breakdown
                    </p>
                    <div className="grid grid-cols-3 gap-1.5 text-center">
                      <div className="rounded bg-slate-50 p-1.5">
                        <p className="text-[10px] text-muted-foreground">NS1</p>
                        <p className="font-bold tabular-nums">{formatNumber(selectedDistrict.ns1Positive)}</p>
                      </div>
                      <div className="rounded bg-slate-50 p-1.5">
                        <p className="text-[10px] text-muted-foreground">IgM</p>
                        <p className="font-bold tabular-nums">{formatNumber(selectedDistrict.igmPositive)}</p>
                      </div>
                      <div className="rounded bg-slate-50 p-1.5">
                        <p className="text-[10px] text-muted-foreground">RT-PCR</p>
                        <p className="font-bold tabular-nums">{formatNumber(selectedDistrict.pcrConfirmed)}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t pt-2">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <TrendingUp className="h-3.5 w-3.5" /> Forecast Trend
                      </span>
                      <span className="font-semibold tabular-nums">
                        {formatSignedPercent(selectedDistrict.trendPct)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Incidence / 100k</span>
                      <span className="font-semibold tabular-nums">
                        {formatDecimal(selectedDistrict.incidencePer100k)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <CloudRain className="h-3.5 w-3.5" /> 7d Rain /{" "}
                        <Droplets className="h-3.5 w-3.5" /> Humidity
                      </span>
                      <span className="font-semibold tabular-nums">
                        {selectedDistrict.rainfall7dMm} mm · {selectedDistrict.humidityPct}%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <Building2 className="h-3.5 w-3.5" /> Labs / Pending
                      </span>
                      <span className="font-semibold tabular-nums">
                        {selectedDistrict.testingLabsCount} labs · {formatNumber(selectedDistrict.pendingTestResults)} pending
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    {focusedDistrict ? (
                      <Button type="button" variant="outline" size="sm" onClick={handleExitIsolation}>
                        <ArrowLeft className="h-3.5 w-3.5" /> Back to Full Map
                      </Button>
                    ) : (
                      <Badge variant="outline" className="text-xs">
                        {selectedDistrict.activeAlertsCount} active alert
                        {selectedDistrict.activeAlertsCount === 1 ? "" : "s"}
                      </Badge>
                    )}
                    <Button asChild size="sm">
                      <Link href={`/forecast/${selectedDistrict.id}`}>
                        Forecast Details <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : null}

            {/* Provincial 26-division Directory (no RDHS prefix) */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">All Divisions ({filteredDistricts.length} / 26)</CardTitle>
              </CardHeader>
              <CardContent className="max-h-[240px] space-y-3 overflow-y-auto pr-2">
                {groupedByProvince.map((group) => (
                  <div key={group.province} className="space-y-1">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {group.province} Province
                    </p>
                    <div className="space-y-1">
                      {group.items.map((d) => (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => {
                            setSelectedId(d.id);
                            setFocusedId(d.id);
                          }}
                          className={`flex w-full items-center justify-between rounded-md border px-2.5 py-1.5 text-left text-xs transition-colors ${
                            selectedDistrict?.id === d.id
                              ? "border-primary bg-primary/5 font-semibold"
                              : "hover:bg-slate-50"
                          }`}
                        >
                          <span className="truncate">
                            <span className="font-mono text-[11px] text-muted-foreground mr-1.5">
                              {d.order}.
                            </span>
                            {d.name}
                          </span>
                          <span className="ml-2 shrink-0 tabular-nums font-semibold">
                            {getCompactMetricText(d)}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
