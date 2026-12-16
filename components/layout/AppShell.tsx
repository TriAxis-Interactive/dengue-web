"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  BookOpen,
  Camera,
  FileCheck2,
  LayoutDashboard,
  Map as MapIcon,
  MapPin,
  Menu,
  Radio,
  ShieldAlert,
  TrendingUp,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { isMockMode, logout } from "@/lib/api";
import { useAlerts } from "@/lib/queries";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  matchPrefix?: boolean;
  badgeCount?: number;
}

const ROUTE_TITLES: Record<string, string> = {
  "/": "National Surveillance Overview",
  "/forecast": "District Dengue Forecasts",
  "/maps": "GIS Surveillance Maps",
  "/maps/incidents": "Dengue Incidents & Forecast Map",
  "/maps/breeding": "Vector Breeding Areas Map",
  "/maps/reports": "Citizen Photo Reports Map",
  "/reports": "Citizen Photo Reports",
  "/alerts": "Early-Warning Alerts",
  "/guide": "Dengue Information & Prevention Guide",
};

function getPageTitle(pathname: string): string {
  if (ROUTE_TITLES[pathname]) return ROUTE_TITLES[pathname];
  if (pathname.startsWith("/forecast/")) return "District Forecast Detail";
  if (pathname.startsWith("/reports/")) return "Citizen Report Inspection";
  return "Dengue Early-Warning System";
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { data: alerts } = useAlerts({ status: "active" }, pathname !== "/login");

  const activeAlertsCount = alerts?.length ?? 0;
  const mockMode = isMockMode();

  if (pathname === "/login") {
    return <>{children}</>;
  }

  const overviewItems: NavItem[] = [
    { label: "Dashboard", href: "/", icon: LayoutDashboard },
  ];

  const surveillanceItems: NavItem[] = [
    { label: "District Forecasts", href: "/forecast", icon: TrendingUp, matchPrefix: true },
    { label: "Maps Hub", href: "/maps", icon: MapIcon },
    { label: "Incidents & Forecast", href: "/maps/incidents", icon: Activity },
    { label: "Breeding Areas", href: "/maps/breeding", icon: MapPin },
    { label: "Citizen Reports Map", href: "/maps/reports", icon: Camera },
  ];

  const operationsItems: NavItem[] = [
    { label: "Citizen Reports", href: "/reports", icon: FileCheck2, matchPrefix: true },
    {
      label: "Alerts & Signals",
      href: "/alerts",
      icon: Bell,
      matchPrefix: true,
      badgeCount: activeAlertsCount,
    },
  ];

  const resourcesItems: NavItem[] = [
    { label: "Dengue Guide & Care", href: "/guide", icon: BookOpen, matchPrefix: true },
  ];

  const isActive = (item: NavItem) => {
    if (item.href === "/") return pathname === "/";
    if (item.matchPrefix) return pathname === item.href || pathname.startsWith(`${item.href}/`);
    return pathname === item.href;
  };

  const renderSection = (title: string, items: NavItem[]) => (
    <div className="space-y-1">
      <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">{title}</p>
      <nav className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-slate-700 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <span className="flex items-center gap-2.5 truncate">
                <Icon className={cn("h-4 w-4 shrink-0", active ? "text-primary-foreground" : "text-slate-500")} />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badgeCount && item.badgeCount > 0 ? (
                <span
                  className={cn(
                    "ml-2 inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums",
                    active ? "bg-white/20 text-white" : "bg-red-100 text-red-700"
                  )}
                >
                  {item.badgeCount}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>
    </div>
  );

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="border-b px-4 py-4">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setMobileOpen(false)}>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-white shadow-xs">
            <ShieldAlert className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold leading-tight text-slate-900">Dengue Early-Warning</p>
            <p className="truncate text-[11px] font-medium text-muted-foreground">Sri Lanka Surveillance</p>
          </div>
        </Link>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {renderSection("Overview", overviewItems)}
        {renderSection("Surveillance & GIS", surveillanceItems)}
        {renderSection("Field Operations", operationsItems)}
        {renderSection("Resources", resourcesItems)}
      </div>

      <div className="border-t bg-slate-50/70 p-3.5 text-xs">
        <div className="flex items-center gap-1.5 text-[11px]">
          <Radio className={cn("h-3 w-3", mockMode ? "text-amber-600" : "text-emerald-600")} />
          <span className="font-medium text-slate-700">
            {mockMode ? "Demo Dataset Active" : "Connected to FastAPI /v1"}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r bg-white lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/40" onClick={() => setMobileOpen(false)} />
          <div className="relative z-10 w-64 border-r bg-white shadow-xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-3 rounded-md p-1.5 text-slate-500 hover:bg-slate-100"
              aria-label="Close navigation menu"
            >
              <X className="h-4 w-4" />
            </button>
            {sidebarContent}
          </div>
        </div>
      ) : null}

      {/* Main Content Wrapper */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3 min-w-0">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">{getPageTitle(pathname)}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Badge variant="outline" className="hidden sm:inline-flex border-slate-200 bg-slate-50 text-slate-700">
              Epi Week 49 · 2026
            </Badge>
            <Badge
              variant="outline"
              className={cn(
                "hidden md:inline-flex",
                mockMode
                  ? "border-amber-200 bg-amber-50 text-amber-800"
                  : "border-emerald-200 bg-emerald-50 text-emerald-800"
              )}
            >
              {mockMode ? "Demo Mode" : "Live API"}
            </Badge>
            {!mockMode ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  logout();
                  router.replace("/login");
                }}
              >
                Sign out
              </Button>
            ) : null}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto max-w-[1440px] space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}

