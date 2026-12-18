/** Map OpenAPI Report / CnnAnalysis → web CitizenReport shape. */

import type { CitizenReport, CnnAnalysis, ReportPriority, ReportStatus } from "@/types/domain";

export type OpenApiCnnLabel =
  | "breeding_likely"
  | "breeding_unlikely"
  | "uncertain"
  | "invalid_image";

export interface OpenApiCnnAnalysis {
  reportId: string;
  label: OpenApiCnnLabel;
  confidence: number;
  modelVersion: string;
  analyzedAt: string;
  extras?: Record<string, unknown>;
}

export interface OpenApiCnnReview {
  reportId: string;
  correctedLabel: OpenApiCnnLabel;
  action: "confirm" | "relabel" | "drop";
  notes?: string | null;
  reviewer: string;
  reviewedAt: string;
  modelLabel?: OpenApiCnnLabel | null;
  modelConfidence?: number | null;
  photoUrl?: string | null;
}

export interface OpenApiReport {
  id: string;
  status: string;
  districtCode?: string | null;
  location: { latitude: number; longitude: number; accuracyMeters?: number | null };
  notes?: string | null;
  photoUrl?: string | null;
  capturedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  cnn?: OpenApiCnnAnalysis | null;
  needsReview?: boolean;
  cnnReview?: OpenApiCnnReview | null;
}

export const UI_STATUS_TO_OPENAPI: Record<string, string> = {
  under_review: "analyzing",
  verified: "analyzed",
  resolved: "closed",
  dismissed: "rejected",
};

const STATUS_MAP: Record<string, ReportStatus> = {
  submitted: "pending",
  queued: "pending",
  analyzing: "under_review",
  analyzed: "verified",
  rejected: "dismissed",
  closed: "resolved",
};

function priorityFromCnn(cnn?: OpenApiCnnAnalysis | null): ReportPriority {
  if (!cnn) return "medium";
  if (cnn.label === "breeding_likely" && cnn.confidence >= 0.7) return "high";
  if (cnn.label === "uncertain") return "medium";
  return "low";
}

function mapCnn(cnn?: OpenApiCnnAnalysis | null): CnnAnalysis {
  if (!cnn) {
    return {
      modelVersion: "none",
      processedAt: new Date(0).toISOString(),
      isBreedingSiteDetected: false,
      predictedClass: "unknown",
      confidence: 0,
      overallRiskScore: 0,
      summary: "No CNN analysis yet.",
      detections: [],
    };
  }
  const positive = cnn.label === "breeding_likely";
  return {
    modelVersion: cnn.modelVersion,
    processedAt: cnn.analyzedAt,
    isBreedingSiteDetected: positive,
    predictedClass: cnn.label,
    confidence: cnn.confidence,
    overallRiskScore: Math.round(cnn.confidence * 100),
    summary: `Model predicted ${cnn.label} (${Math.round(cnn.confidence * 100)}% confidence).`,
    detections: [],
  };
}

export function openApiReportToCitizenReport(r: OpenApiReport): CitizenReport {
  const district = r.districtCode || "UNK";
  return {
    id: r.id,
    title: r.notes?.trim() || `Citizen report ${r.id.slice(0, 8)}`,
    description: r.notes || "Citizen-submitted breeding-site photo.",
    districtId: district,
    districtName: district,
    mohArea: "—",
    address: `${r.location.latitude.toFixed(5)}, ${r.location.longitude.toFixed(5)}`,
    lat: r.location.latitude,
    lng: r.location.longitude,
    submittedAt: r.capturedAt || r.createdAt,
    reporterType: "citizen",
    photoUrl: r.photoUrl || "",
    status: STATUS_MAP[r.status] || "pending",
    priority: priorityFromCnn(r.cnn),
    cnnAnalysis: mapCnn(r.cnn),
    reviewNotes: r.cnnReview
      ? [
          {
            id: `hitl-${r.id}`,
            author: r.cnnReview.reviewer,
            role: "authority",
            createdAt: r.cnnReview.reviewedAt,
            note: `HITL ${r.cnnReview.action}: ${r.cnnReview.correctedLabel}${
              r.cnnReview.notes ? ` — ${r.cnnReview.notes}` : ""
            }`,
          },
        ]
      : [],
  };
}
