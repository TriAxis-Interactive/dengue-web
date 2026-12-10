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
import { formatDecimal, formatNumber, formatSignedPercent } from "@/lib/utils";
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

/**
 * Curated label positions inside/beside each of the 26 divisions so on-map names
 * and numeric counts stay legible without overlapping neighboring divisions.
 */
const LABEL_COORDS: Record<string, [number, number]> = {
  jaffna: [9.69, 80.12],
  kilinochchi: [9.44, 80.32],
  mullaitivu: [9.21, 80.6],
  mannar: [8.87, 79.99],
  vavuniya: [8.81, 80.49],
  trincomalee: [8.58, 81.08],
  anuradhapura: [8.37, 80.47],
  polonnaruwa: [8.0, 81.05],
  puttalam: [7.93, 79.91],
  kurunegala: [7.72, 80.24],
  matale: [7.67, 80.74],
  batticaloa: [7.79, 81.55],
  ampara: [7.35, 81.39],
  kalmunai: [7.26, 81.82],
  kandy: [7.26, 80.71],
  gampaha: [7.13, 79.96],
  kegalle: [7.15, 80.35],
  badulla: [7.06, 81.04],
  "nuwara-eliya": [6.96, 80.72],
  colombo: [6.86, 79.93],
  monaragala: [6.83, 81.25],
  kalutara: [6.56, 80.08],
  ratnapura: [6.57, 80.56],
  hambantota: [6.27, 81.16],
  galle: [6.19, 80.21],
  matara: [6.14, 80.56],
};

interface ChoroplethBucket {
  max: number; // inclusive upper bound (Infinity for top tier)
  label: string;
  color: string;
  darkText: boolean;
}

const CHOROPLETH_PALETTE = [
  "#FDEEE0", // Tier 1: pale cream
  "#F5C6A5", // Tier 2: soft peach
  "#E89673", // Tier 3: warm terracotta
  "#D96547", // Tier 4: deep coral
  "#C83324", // Tier 5: vermilion red
  "#A60B0B", // Tier 6: deep crimson
] as const;

const METRIC_BRACKETS: Record<MetricMode, { title: string; buckets: ChoroplethBucket[] }> = {
  tests: {
    title: "Dengue Test Cases",
    buckets: [
      { max: 30, label: "0 - 30", color: CHOROPLETH_PALETTE[0], darkText: true },
      { max: 60, label: "31 - 60", color: CHOROPLETH_PALETTE[1], darkText: true },
      { max: 200, label: "61 - 200", color: CHOROPLETH_PALETTE[2], darkText: true },
      { max: 500, label: "201 - 500", color: CHOROPLETH_PALETTE[3], darkText: true },
      { max: 1000, label: "501 - 1000", color: CHOROPLETH_PALETTE[4], darkText: false },
      { max: Infinity, label: "> 1000", color: CHOROPLETH_PALETTE[5], darkText: false },
    ],
  },
  current: {
    title: "Weekly Cases",
    buckets: [
      { max: 30, label: "0 - 30", color: CHOROPLETH_PALETTE[0], darkText: true },
      { max: 60, label: "31 - 60", color: CHOROPLETH_PALETTE[1], darkText: true },
      { max: 150, label: "61 - 150", color: CHOROPLETH_PALETTE[2], darkText: true },
      { max: 300, label: "151 - 300", color: CHOROPLETH_PALETTE[3], darkText: true },
      { max: 450, label: "301 - 450", color: CHOROPLETH_PALETTE[4], darkText: false },
      { max: Infinity, label: "> 450", color: CHOROPLETH_PALETTE[5], darkText: false },
    ],
  },
  forecast4w: {
    title: "4-Week Forecast",
    buckets: [
      { max: 150, label: "0 - 150", color: CHOROPLETH_PALETTE[0], darkText: true },
      { max: 300, label: "151 - 300", color: CHOROPLETH_PALETTE[1], darkText: true },
      { max: 700, label: "301 - 700", color: CHOROPLETH_PALETTE[2], darkText: true },
      { max: 1200, label: "701 - 1200", color: CHOROPLETH_PALETTE[3], darkText: true },
      { max: 2000, label: "1201 - 2000", color: CHOROPLETH_PALETTE[4], darkText: false },
      { max: Infinity, label: "> 2000", color: CHOROPLETH_PALETTE[5], darkText: false },
    ],
  },
  incidence: {
    title: "Incidence / 100k",
    buckets: [
      { max: 4, label: "0 - 4", color: CHOROPLETH_PALETTE[0], darkText: true },
      { max: 8, label: "4.1 - 8", color: CHOROPLETH_PALETTE[1], darkText: true },
      { max: 12, label: "8.1 - 12", color: CHOROPLETH_PALETTE[2], darkText: true },
      { max: 16, label: "12.1 - 16", color: CHOROPLETH_PALETTE[3], darkText: true },
      { max: 20, label: "16.1 - 20", color: CHOROPLETH_PALETTE[4], darkText: false },
      { max: Infinity, label: "> 20", color: CHOROPLETH_PALETTE[5], darkText: false },
    ],
  },
};

function getMetricValue(d: DistrictForecast, metric: MetricMode): number {
  if (metric === "tests") return d.positiveTestCases;
  if (metric === "current") return d.currentWeeklyCases;
  if (metric === "forecast4w") return d.predicted4WeekCases;
  return d.incidencePer100k;
}

function getBucketForValue(val: number, metric: MetricMode): ChoroplethBucket {
  const buckets = METRIC_BRACKETS[metric].buckets;
  return buckets.find((b) => val <= b.max) ?? buckets[buckets.length - 1];
}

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

  const getMetricTooltipText = React.useCallback(
    (d: DistrictForecast) => {
      if (metric === "tests") {
        return `${formatNumber(d.positiveTestCases)} test cases / ${formatNumber(d.totalTestsConducted)} tested (${formatDecimal(d.positivityRatePct)}%)`;
      }
      if (metric === "current") return `${formatNumber(d.currentWeeklyCases)} weekly cases`;
      if (metric === "forecast4w") return `${formatNumber(d.predicted4WeekCases)} 4-wk forecast`;
      return `${formatDecimal(d.incidencePer100k)} per 100k`;
    },
    [metric]
  );

  const getDisplayCount = (d: DistrictForecast) => {
    const val = getMetricValue(d, metric);
    return metric === "incidence" ? formatDecimal(val, 1) : String(Math.round(val));
  };

  const renderPolygons = React.useCallback(
    (map: L.Map, group: L.LayerGroup) => {
      group.clearLayers();

      if (focusedDistrict) {
        const feature = FEATURE_BY_ID.get(focusedDistrict.id);
        if (feature) {
          const val = getMetricValue(focusedDistrict, metric);
          const bucket = getBucketForValue(val, metric);

          const districtLayer = L.geoJSON(feature, {
            style: {
              color: "#7C2D12",
              weight: 2,
              fillColor: bucket.color,
              fillOpacity: 0.92,
            },
          });

          districtLayer.bindTooltip(
            `<div style="font-weight:700;color:#0F172A">${focusedDistrict.name} (${focusedDistrict.province})</div>
             <div style="font-size:11px;color:#475569">${getMetricTooltipText(focusedDistrict)}</div>`,
            { sticky: true, direction: "top" }
          );

          districtLayer.addTo(group);

          const bounds = districtLayer.getBounds();
          if (bounds.isValid()) {
            const center = bounds.getCenter();
            const textColor = bucket.darkText ? "#111827" : "#FFFFFF";
            const textShadow = bucket.darkText
              ? "0 0 4px rgba(255,255,255,0.95), 0 1px 2px rgba(255,255,255,0.9)"
              : "0 1px 3px rgba(0,0,0,0.65)";

            const labelIcon = L.divIcon({
              className: "",
              iconSize: [140, 38],
              iconAnchor: [70, 19],
              html: `<div style="text-align:center;pointer-events:none;color:${textColor};text-shadow:${textShadow};">
                <div style="font-size:14px;font-weight:700;line-height:1.15;">${focusedDistrict.name}</div>
                <div style="font-size:13px;font-weight:700;line-height:1.15;">${getDisplayCount(focusedDistrict)}</div>
              </div>`,
            });
            L.marker(center, { icon: labelIcon, interactive: false }).addTo(group);

            map.setMaxBounds(bounds.pad(0.3));
            const targetZoom = Math.min(11.5, map.getBoundsZoom(bounds, false, L.point(36, 36)));
            map.setMinZoom(Math.max(8, targetZoom - 1));
            map.fitBounds(bounds, { padding: [36, 36], maxZoom: 11.5, animate: true });
          }
          return;
        }
      }

      // Full Sri Lanka Choropleth Mode
      map.setMinZoom(7);
      const combinedBounds = L.latLngBounds([]);

      filteredDistricts.forEach((d) => {
        const feature = FEATURE_BY_ID.get(d.id);
        if (!feature) return;

        const val = getMetricValue(d, metric);
        const bucket = getBucketForValue(val, metric);
        const isSelected = selectedDistrict?.id === d.id;

        const polyLayer = L.geoJSON(feature, {
          style: {
            color: isSelected ? "#0F172A" : "#8B5E4B",
            weight: isSelected ? 2 : 0.9,
            fillColor: bucket.color,
            fillOpacity: 0.96,
          },
        });

        polyLayer.bindTooltip(
          `<div style="font-weight:700;color:#0F172A">${d.order}. ${d.name} (${d.province})</div>
           <div style="font-size:11px;color:#475569">${getMetricTooltipText(d)}</div>`,
          { sticky: true, direction: "top" }
        );

        polyLayer.on("mouseover", () => {
          polyLayer.setStyle({ weight: 2.2, color: "#0F172A" });
        });

        polyLayer.on("mouseout", () => {
          polyLayer.setStyle({
            color: isSelected ? "#0F172A" : "#8B5E4B",
            weight: isSelected ? 2 : 0.9,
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

        // Direct on-map label (Division Name + bold numeric count)
        const labelPos = LABEL_COORDS[d.id] ?? [d.lat, d.lng];
        const useDarkText = bucket.darkText || !isSelected;
        const labelColor = bucket.darkText ? "#111827" : "#FFFFFF";
        const labelShadow = bucket.darkText
          ? "0 0 3px rgba(255,255,255,0.92), 0 0 6px rgba(255,255,255,0.85)"
          : "0 1px 3px rgba(15,23,42,0.75)";
        void useDarkText;

        const labelIcon = L.divIcon({
          className: "",
          iconSize: [86, 26],
          iconAnchor: [43, 13],
          html: `<div style="text-align:center;cursor:pointer;color:${labelColor};text-shadow:${labelShadow};font-family:var(--font-sans);user-select:none;">
            <div style="font-size:10px;font-weight:700;line-height:1.1;white-space:nowrap;">${d.name}</div>
            <div style="font-size:10.5px;font-weight:700;line-height:1.1;">${getDisplayCount(d)}</div>
          </div>`,
        });

        const labelMarker = L.marker(labelPos, { icon: labelIcon });
        labelMarker.on("click", () => {
          setSelectedId(d.id);
          setFocusedId(d.id);
        });
        labelMarker.addTo(group);
      });

      if (combinedBounds.isValid()) {
        map.setMaxBounds(combinedBounds.pad(0.25));
        map.fitBounds(combinedBounds, { padding: [22, 22], animate: true });
      }
    },
    [filteredDistricts, focusedDistrict, getMetricTooltipText, metric, selectedDistrict?.id]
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

  const activeLegend = METRIC_BRACKETS[metric];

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
                <SelectItem value="critical">Critical Risk</SelectItem>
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
              heightClass="h-[650px]"
              showBaseOutline={false}
              onMapReady={handleMapReady}
              onResetView={handleExitIsolation}
            >
              {/* Single-division isolation banner */}
              {focusedDistrict ? (
                <div className="absolute left-12 top-3 z-[400] flex flex-wrap items-center gap-2 rounded-lg border border-slate-300 bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur">
                  <span className="text-xs font-semibold text-slate-900">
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

              {/* Top-Right Legend + North Arrow (matching uploaded reference map) */}
              <div className="absolute right-3 top-3 z-[400] flex items-start gap-3 rounded-lg border border-slate-200 bg-white/95 p-3 shadow-xs backdrop-blur">
                <div>
                  <p className="text-xs font-bold text-slate-900 mb-1.5">{activeLegend.title}</p>
                  <div className="space-y-1">
                    {activeLegend.buckets.map((b) => (
                      <div key={b.label} className="flex items-center gap-2 text-[11px] text-slate-800">
                        <span
                          className="inline-block h-3.5 w-6 shrink-0 border border-slate-400/70"
                          style={{ backgroundColor: b.color }}
                        />
                        <span className="tabular-nums font-medium">{b.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* North Compass Arrow */}
                <div className="flex flex-col items-center pt-0.5 select-none" aria-hidden="true">
                  <span className="text-[11px] font-bold text-slate-900 leading-none mb-0.5">N</span>
                  <svg width="20" height="32" viewBox="0 0 20 32" fill="none">
                    <polygon points="10,2 18,28 10,22" fill="#FFFFFF" stroke="#0F172A" strokeWidth="1.25" />
                    <polygon points="10,2 2,28 10,22" fill="#0F172A" stroke="#0F172A" strokeWidth="1.25" />
                  </svg>
                </div>
              </div>

              {/* Bottom-Left Kilometers Scale Bar */}
              <div className="absolute bottom-3 left-3 z-[400] rounded bg-white/90 px-2.5 py-1.5 text-[10px] font-medium text-slate-800 border border-slate-200">
                <div className="flex items-center justify-between w-[160px] mb-0.5 tabular-nums">
                  <span>0</span>
                  <span>25</span>
                  <span>50</span>
                  <span>100 Kilometers</span>
                </div>
                <div className="flex h-1.5 w-[124px] border border-slate-800">
                  <div className="w-1/4 bg-slate-900" />
                  <div className="w-1/4 bg-white border-l border-slate-800" />
                  <div className="w-1/2 bg-slate-900 border-l border-slate-800" />
                </div>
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
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-md border bg-slate-50/70 p-2.5">
                      <p className="text-[11px] font-medium text-muted-foreground">Dengue Test Cases</p>
                      <p className="mt-0.5 text-xl font-bold tabular-nums text-red-700">
                        {formatNumber(selectedDistrict.positiveTestCases)}
                      </p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        {formatNumber(selectedDistrict.totalTestsConducted)} tested ·{" "}
                        {formatDecimal(selectedDistrict.positivityRatePct)}%
                      </p>
                    </div>
                    <div className="rounded-md border bg-slate-50/70 p-2.5">
                      <p className="text-[11px] font-medium text-muted-foreground">4-Week Forecast</p>
                      <p className="mt-0.5 text-xl font-bold tabular-nums text-orange-700">
                        {formatNumber(selectedDistrict.predicted4WeekCases)}
                      </p>
                      <p className="text-[11px] text-muted-foreground tabular-nums">
                        Weekly: {formatNumber(selectedDistrict.currentWeeklyCases)}
                      </p>
                    </div>
                  </div>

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

            {/* Provincial 26-division Directory */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">All Divisions ({filteredDistricts.length} / 26)</CardTitle>
              </CardHeader>
              <CardContent className="max-h-[300px] space-y-3 overflow-y-auto pr-2">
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
                            {getDisplayCount(d)}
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
