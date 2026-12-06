"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Camera, LayoutGrid, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

const MAP_TABS = [
  { href: "/maps", label: "All Maps Hub", icon: LayoutGrid },
  { href: "/maps/incidents", label: "Incidents & Forecast", icon: Activity },
  { href: "/maps/breeding", label: "Breeding Areas", icon: MapPin },
  { href: "/maps/reports", label: "Citizen Photo Reports", icon: Camera },
];

export function MapSectionNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-wrap items-center gap-2 border-b pb-3">
      {MAP_TABS.map((tab) => {
        const Icon = tab.icon;
        const active = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
              active
                ? "border-primary bg-primary text-primary-foreground shadow-xs"
                : "border-border bg-card text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}

