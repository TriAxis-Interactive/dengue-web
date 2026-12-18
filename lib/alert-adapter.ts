import { DISTRICT_BY_CODE } from "@/lib/districts";
import type { Alert, AlertSeverity } from "@/types";
import type { OpenApiDistrictCode } from "@/types/openapi";

export type OpenApiAlertLevel = "info" | "watch" | "warning" | "critical";
export type OpenApiAlertStatus = "active" | "acknowledged" | "resolved";

export interface OpenApiAlert {
  id: string;
  level: OpenApiAlertLevel;
  districtCode?: OpenApiDistrictCode | null;
  title: string;
  message: string;
  relatedReportId?: string | null;
  createdAt: string;
  expiresAt?: string | null;
  status?: OpenApiAlertStatus;
  acknowledgedAt?: string | null;
  resolvedAt?: string | null;
}

function toUiSeverity(level: OpenApiAlertLevel): AlertSeverity {
  if (level === "critical") return "critical";
  if (level === "warning") return "high";
  if (level === "watch") return "medium";
  return "low";
}

export function openApiAlertToAlert(item: OpenApiAlert): Alert {
  const districtId = item.districtCode ?? "";
  const districtName = item.districtCode
    ? DISTRICT_BY_CODE[item.districtCode]?.name ?? item.districtCode
    : "National";
  return {
    id: item.id,
    title: item.title,
    message: item.message,
    severity: toUiSeverity(item.level),
    category: "forecast_surge",
    status: item.status ?? "active",
    districtId,
    districtName,
    triggerMetric: item.level,
    issuedAt: item.createdAt,
    acknowledgedAt: item.acknowledgedAt ?? undefined,
    resolvedAt: item.resolvedAt ?? undefined,
    recommendedActions: ["Review the district forecast and plan field inspection."],
  };
}

export function alertTriageCaption(alert: {
  status: string;
  acknowledgedAt?: string;
  resolvedAt?: string;
}): string {
  if (alert.status === "resolved") {
    return "Resolved";
  }
  if (alert.status === "acknowledged") {
    return "Acknowledged";
  }
  return "Awaiting officer acknowledgment";
}
