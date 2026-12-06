"use client";

import * as React from "react";
import L from "leaflet";
import { LeafletBaseMap } from "@/components/maps/LeafletBaseMap";

export function MiniLocationMap({
  lat,
  lng,
  label,
}: {
  lat: number;
  lng: number;
  label: string;
}) {
  const handleMapReady = React.useCallback(
    (_map: L.Map, group: L.LayerGroup) => {
      const icon = L.divIcon({
        className: "",
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        html: `<div style="width:22px;height:22px;border-radius:9999px;background:#DC2626;border:3px solid #FFFFFF;box-shadow:0 2px 8px rgba(15,23,42,0.4)"></div>`,
      });
      L.marker([lat, lng], { icon }).bindTooltip(label, { direction: "top" }).addTo(group);
    },
    [lat, lng, label]
  );

  return <LeafletBaseMap center={[lat, lng]} zoom={14} heightClass="h-[230px]" onMapReady={handleMapReady} />;
}

