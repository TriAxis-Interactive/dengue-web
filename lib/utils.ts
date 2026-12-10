import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type {
  AlertCategory,
  AlertSeverity,
  AlertStatus,
  HabitatType,
  ReportPriority,
  ReportStatus,
  RiskLevel,
} from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en-LK").format(Math.round(value));
}

export function formatDecimal(value: number, digits = 1): string {
  return new Intl.NumberFormat("en-LK", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

export function formatSignedPercent(value: number): string {
  const rounded = Math.round(value * 10) / 10;
  return `${rounded > 0 ? "+" : ""}${rounded}%`;
}

export function formatDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function formatShortDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
  }).format(date);
}

export function formatRelativeTime(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date("2026-12-06T12:30:00+05:30");
  const diffMs = now.getTime() - date.getTime();
  if (Number.isNaN(diffMs)) return isoString;

  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 60) return `${Math.max(1, diffMins)}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

export function getRiskMeta(level: RiskLevel) {
  switch (level) {
    case "very_high":
      return {
        label: "Very high",
        color: "#B91C1C",
        fill: "#EF4444",
        badgeClass: "border-red-200 bg-red-50 text-red-800",
        dotClass: "bg-red-600",
      };
    case "high":
      return {
        label: "High",
        color: "#C2410C",
        fill: "#F97316",
        badgeClass: "border-orange-200 bg-orange-50 text-orange-800",
        dotClass: "bg-orange-500",
      };
    case "moderate":
      return {
        label: "Moderate",
        color: "#B45309",
        fill: "#F59E0B",
        badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
        dotClass: "bg-amber-500",
      };
    case "low":
    default:
      return {
        label: "Low",
        color: "#047857",
        fill: "#10B981",
        badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
        dotClass: "bg-emerald-600",
      };
  }
}

export function getReportStatusMeta(status: ReportStatus) {
  switch (status) {
    case "pending":
      return {
        label: "Pending Review",
        badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
        pinColor: "#D97706",
      };
    case "under_review":
      return {
        label: "Under Review",
        badgeClass: "border-sky-200 bg-sky-50 text-sky-800",
        pinColor: "#0284C7",
      };
    case "verified":
      return {
        label: "Verified Hazard",
        badgeClass: "border-red-200 bg-red-50 text-red-800",
        pinColor: "#DC2626",
      };
    case "action_dispatched":
      return {
        label: "PHI Dispatched",
        badgeClass: "border-indigo-200 bg-indigo-50 text-indigo-800",
        pinColor: "#4F46E5",
      };
    case "resolved":
      return {
        label: "Resolved",
        badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
        pinColor: "#059669",
      };
    case "dismissed":
    default:
      return {
        label: "Dismissed",
        badgeClass: "border-slate-200 bg-slate-100 text-slate-700",
        pinColor: "#64748B",
      };
  }
}

export function getPriorityMeta(priority: ReportPriority) {
  switch (priority) {
    case "critical":
      return {
        label: "Critical",
        badgeClass: "border-red-200 bg-red-50 text-red-800",
      };
    case "high":
      return {
        label: "High",
        badgeClass: "border-orange-200 bg-orange-50 text-orange-800",
      };
    case "medium":
      return {
        label: "Medium",
        badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
      };
    case "low":
    default:
      return {
        label: "Low",
        badgeClass: "border-slate-200 bg-slate-100 text-slate-700",
      };
  }
}

export function getAlertSeverityMeta(severity: AlertSeverity) {
  switch (severity) {
    case "critical":
      return {
        label: "Critical",
        badgeClass: "border-red-200 bg-red-50 text-red-800",
        barClass: "bg-red-600",
      };
    case "high":
      return {
        label: "High",
        badgeClass: "border-orange-200 bg-orange-50 text-orange-800",
        barClass: "bg-orange-500",
      };
    case "medium":
      return {
        label: "Medium",
        badgeClass: "border-amber-200 bg-amber-50 text-amber-800",
        barClass: "bg-amber-500",
      };
    case "low":
    default:
      return {
        label: "Low",
        badgeClass: "border-slate-200 bg-slate-100 text-slate-700",
        barClass: "bg-slate-400",
      };
  }
}

export function getAlertStatusMeta(status: AlertStatus) {
  switch (status) {
    case "active":
      return {
        label: "Active",
        badgeClass: "border-red-200 bg-red-50 text-red-800",
      };
    case "acknowledged":
      return {
        label: "Acknowledged",
        badgeClass: "border-sky-200 bg-sky-50 text-sky-800",
      };
    case "resolved":
    default:
      return {
        label: "Resolved",
        badgeClass: "border-emerald-200 bg-emerald-50 text-emerald-800",
      };
  }
}

export function getHabitatLabel(habitat: HabitatType): string {
  switch (habitat) {
    case "stagnant_water":
      return "Stagnant Water Pool";
    case "construction_site":
      return "Construction Site";
    case "discarded_containers":
      return "Discarded Containers";
    case "blocked_drain":
      return "Blocked Storm Drain";
    case "tire_dump":
      return "Discarded Tire Dump";
    case "marsh_vegetation":
      return "Peri-Urban Marsh";
  }
}

export function getAlertCategoryLabel(category: AlertCategory): string {
  switch (category) {
    case "outbreak_threshold":
      return "Outbreak Threshold";
    case "forecast_surge":
      return "Forecast Surge";
    case "breeding_cluster":
      return "Breeding Cluster";
    case "cnn_high_confidence":
      return "CNN Photo Signal";
    case "weather_advisory":
      return "Monsoon Advisory";
  }
}

