"use client";

import * as React from "react";
import L from "leaflet";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import sriLankaRdhsRaw from "@/lib/sri-lanka-rdhs.json";
import { cn } from "@/lib/utils";

export const SRI_LANKA_CENTER: [number, number] = [7.8731, 80.7718];
export const SRI_LANKA_DEFAULT_ZOOM = 7.5;

const SRI_LANKA_GEOJSON = sriLankaRdhsRaw as unknown as GeoJSON.FeatureCollection;

export function LeafletBaseMap({
  center,
  zoom,
  heightClass = "h-[540px]",
  showBaseOutline = true,
  onMapReady,
  onResetView,
  children,
}: {
  center?: [number, number];
  zoom?: number;
  heightClass?: string;
  showBaseOutline?: boolean;
  onMapReady?: (map: L.Map, overlayGroup: L.LayerGroup) => void;
  onResetView?: () => void;
  children?: React.ReactNode;
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const mapRef = React.useRef<L.Map | null>(null);
  const overlayGroupRef = React.useRef<L.LayerGroup | null>(null);
  const sriLankaBoundsRef = React.useRef<L.LatLngBounds | null>(null);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Guard against React Strict Mode double-mount leftovers
    if ((el as unknown as { _leaflet_id?: number })._leaflet_id) {
      delete (el as unknown as { _leaflet_id?: number })._leaflet_id;
    }

    const baseGeoLayer = L.geoJSON(SRI_LANKA_GEOJSON, {
      interactive: false,
      style: {
        fillColor: "#F8FAFC",
        fillOpacity: 1,
        color: "#CBD5E1",
        weight: 1,
      },
    });

    const sriLankaBounds = baseGeoLayer.getBounds();
    sriLankaBoundsRef.current = sriLankaBounds;

    const map = L.map(el, {
      center: center ?? SRI_LANKA_CENTER,
      zoom: zoom ?? SRI_LANKA_DEFAULT_ZOOM,
      minZoom: 7,
      maxZoom: 14,
      zoomSnap: 0.25,
      attributionControl: false,
      zoomControl: true,
      scrollWheelZoom: true,
      maxBounds: sriLankaBounds.pad(0.25),
      maxBoundsViscosity: 0.9,
    });

    if (showBaseOutline) {
      baseGeoLayer.addTo(map);
    }

    if (!center && !zoom && sriLankaBounds.isValid()) {
      map.fitBounds(sriLankaBounds, { padding: [18, 18] });
    }

    const overlayGroup = L.layerGroup().addTo(map);

    mapRef.current = map;
    overlayGroupRef.current = overlayGroup;

    if (onMapReady) {
      onMapReady(map, overlayGroup);
    }

    return () => {
      overlayGroup.clearLayers();
      map.remove();
      mapRef.current = null;
      overlayGroupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleResetView = () => {
    if (onResetView) {
      onResetView();
    }
    const map = mapRef.current;
    const bounds = sriLankaBoundsRef.current;
    if (!map) return;

    map.setMinZoom(7);
    if (bounds && bounds.isValid()) {
      map.setMaxBounds(bounds.pad(0.25));
    }

    if (center && zoom !== undefined) {
      map.setView(center, zoom, { animate: true });
    } else if (bounds && bounds.isValid()) {
      map.fitBounds(bounds, { padding: [18, 18], animate: true });
    }
  };

  return (
    <div className={cn("relative w-full overflow-hidden rounded-lg border border-slate-300 bg-white", heightClass)}>
      <div ref={containerRef} className="h-full w-full z-0" />

      {/* Top-left reset control below zoom buttons, keeping top-right clear for legend + north arrow */}
      <div className="absolute left-2.5 top-[78px] z-[400] flex items-center">
        <Button
          type="button"
          size="icon"
          variant="outline"
          onClick={handleResetView}
          className="h-[30px] w-[30px] border-slate-300 bg-white/95 shadow-xs hover:bg-slate-50"
          title="Reset Sri Lanka view"
          aria-label="Reset map view"
        >
          <RotateCcw className="h-3.5 w-3.5" />
        </Button>
      </div>

      {children}
    </div>
  );
}
