"use client";

import * as React from "react";
import Link from "next/link";
import L from "leaflet";
import { ArrowRight, Camera, Cpu, MapPin } from "lucide-react";
import { LeafletBaseMap } from "@/components/maps/LeafletBaseMap";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EmptyState, PriorityBadge, ReportStatusBadge } from "@/components/ui/state-views";
import { formatRelativeTime, getReportStatusMeta } from "@/lib/utils";
import type { CitizenReport, ReportStatus } from "@/types";

export function CitizenReportsMap({ reports }: { reports: CitizenReport[] }) {
  const [statusFilter, setStatusFilter] = React.useState<ReportStatus | "all">("all");
  const [cnnFilter, setCnnFilter] = React.useState<"all" | "positive" | "negative">("all");
  const [selectedId, setSelectedId] = React.useState<string | null>(reports[0]?.id ?? null);

  const mapRef = React.useRef<L.Map | null>(null);
  const layerGroupRef = React.useRef<L.LayerGroup | null>(null);

  const filteredReports = React.useMemo(
    () =>
      reports.filter((r) => {
        if (statusFilter !== "all" && r.status !== statusFilter) return false;
        if (cnnFilter === "positive" && !r.cnnAnalysis.isBreedingSiteDetected) return false;
        if (cnnFilter === "negative" && r.cnnAnalysis.isBreedingSiteDetected) return false;
        return true;
      }),
    [reports, statusFilter, cnnFilter]
  );

  const selectedReport = React.useMemo(
    () => filteredReports.find((r) => r.id === selectedId) ?? filteredReports[0] ?? null,
    [filteredReports, selectedId]
  );

  const renderPins = React.useCallback(
    (map: L.Map, group: L.LayerGroup) => {
      group.clearLayers();
      filteredReports.forEach((r) => {
        const meta = getReportStatusMeta(r.status);
        const isSelected = selectedReport?.id === r.id;
        const cnnPositive = r.cnnAnalysis.isBreedingSiteDetected;

        const icon = L.divIcon({
          className: "",
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          html: `<div style="
            width:26px;height:26px;border-radius:9999px;
            background:${meta.pinColor};
            border:${isSelected ? "3px solid #0F172A" : cnnPositive ? "2.5px solid #FEE2E2" : "2px solid #FFFFFF"};
            box-shadow:0 2px 8px rgba(15,23,42,0.35);
            display:flex;align-items:center;justify-content:center;
            color:#FFFFFF;font-size:11px;font-weight:700;
          ">${cnnPositive ? "!" : "✓"}</div>`,
        });

        const marker = L.marker([r.lat, r.lng], { icon });
        marker.bindTooltip(
          `<div style="font-weight:600;color:#0F172A">${r.id} · ${r.districtName}</div>
           <div style="font-size:11px;color:#475569">${r.cnnAnalysis.predictedClass} (${Math.round(
             r.cnnAnalysis.confidence * 100
           )}%)</div>`,
          { direction: "top", offset: [0, -10] }
        );

        marker.on("click", () => {
          setSelectedId(r.id);
          map.setView([r.lat, r.lng], Math.max(map.getZoom(), 11), { animate: true });
        });

        marker.addTo(group);
      });
    },
    [filteredReports, selectedReport?.id]
  );

  const handleMapReady = React.useCallback(
    (map: L.Map, group: L.LayerGroup) => {
      mapRef.current = map;
      layerGroupRef.current = group;
      renderPins(map, group);
    },
    [renderPins]
  );

  React.useEffect(() => {
    if (mapRef.current && layerGroupRef.current) {
      renderPins(mapRef.current, layerGroupRef.current);
    }
  }, [renderPins]);

  return (
    <div className="space-y-4">
      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as ReportStatus | "all")}>
            <SelectTrigger className="w-[180px] h-8 text-xs">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending Review</SelectItem>
              <SelectItem value="under_review">Under Review</SelectItem>
              <SelectItem value="verified">Verified Hazard</SelectItem>
              <SelectItem value="action_dispatched">PHI Dispatched</SelectItem>
              <SelectItem value="resolved">Resolved</SelectItem>
              <SelectItem value="dismissed">Dismissed</SelectItem>
            </SelectContent>
          </Select>

          <Select value={cnnFilter} onValueChange={(v) => setCnnFilter(v as "all" | "positive" | "negative")}>
            <SelectTrigger className="w-[195px] h-8 text-xs">
              <SelectValue placeholder="All CNN Results" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All CNN Screening Results</SelectItem>
              <SelectItem value="positive">Breeding Site Detected</SelectItem>
              <SelectItem value="negative">No Active Hazard</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {filteredReports.length === 0 ? (
        <EmptyState
          title="No citizen photo reports match these filters"
          description="Clear the status or CNN screening filters to view geotagged citizen submissions."
          actionLabel="Reset Filters"
          onAction={() => {
            setStatusFilter("all");
            setCnnFilter("all");
          }}
        />
      ) : (
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <LeafletBaseMap heightClass="h-[540px]" onMapReady={handleMapReady}>
              <div className="absolute bottom-3 left-3 z-[400] rounded-lg border bg-white/95 p-3 shadow-sm backdrop-blur">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                  Report Pin Legend
                </p>
                <div className="mt-1.5 flex flex-wrap gap-3 text-xs">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-600" /> Pending
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-600" /> Verified
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-indigo-600" /> Dispatched
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" /> Resolved
                  </span>
                </div>
              </div>
            </LeafletBaseMap>
          </div>

          <div className="lg:col-span-4 space-y-4">
            {selectedReport ? (
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">{selectedReport.id}</span>
                    <ReportStatusBadge status={selectedReport.status} />
                  </div>
                  <CardTitle className="text-sm leading-snug">{selectedReport.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-md border bg-slate-100">
                    <img
                      src={selectedReport.photoUrl}
                      alt={selectedReport.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute bottom-2 left-2">
                      <Badge className="bg-slate-900/85 text-white border-0 text-[11px]">
                        <Cpu className="h-3 w-3" />
                        {Math.round(selectedReport.cnnAnalysis.confidence * 100)}%{" "}
                        {selectedReport.cnnAnalysis.isBreedingSiteDetected ? "Breeding Risk" : "Clear"}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">CNN Classification</span>
                      <span className="font-semibold text-foreground">{selectedReport.cnnAnalysis.predictedClass}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">MOH Division</span>
                      <span className="font-medium">{selectedReport.mohArea}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">Priority</span>
                      <PriorityBadge priority={selectedReport.priority} />
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t pt-3">
                    <span className="text-[11px] text-muted-foreground">
                      Submitted {formatRelativeTime(selectedReport.submittedAt)}
                    </span>
                    <Button asChild size="sm">
                      <Link href={`/reports/${selectedReport.id}`}>
                        Review Report <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : null}

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <Camera className="h-4 w-4 text-primary" /> Geotagged Reports ({filteredReports.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="max-h-[175px] space-y-1.5 overflow-y-auto pr-2">
                {filteredReports.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(r.id);
                      mapRef.current?.setView([r.lat, r.lng], 12, { animate: true });
                    }}
                    className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-left text-xs transition-colors ${
                      selectedReport?.id === r.id ? "border-primary bg-primary/5 font-semibold" : "hover:bg-slate-50"
                    }`}
                  >
                    <span className="flex items-center gap-2 truncate">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      <span className="truncate">
                        {r.id} · {r.districtName}
                      </span>
                    </span>
                    <span className="ml-2 shrink-0 tabular-nums text-muted-foreground">
                      {Math.round(r.cnnAnalysis.confidence * 100)}%
                    </span>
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

