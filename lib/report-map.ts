import { DISTRICT_BY_CODE } from "@/lib/districts";
import { getHabitatLabel } from "@/lib/utils";
import type { BreedingArea, CitizenReport, RiskLevel } from "@/types";
import type { OpenApiDistrictCode } from "@/types/openapi";

export const REPORT_MAP_RADIUS_METERS = 80;

function riskFromCnn(report: CitizenReport): { riskLevel: RiskLevel; riskScore: number } {
  const label = report.cnnAnalysis.predictedClass;
  const confidence = report.cnnAnalysis.confidence;
  const riskScore = Math.round(confidence * 100);
  if (label === "breeding_likely" && confidence >= 0.7) {
    return { riskLevel: confidence >= 0.85 ? "very_high" : "high", riskScore };
  }
  if (label === "uncertain") {
    return { riskLevel: "moderate", riskScore };
  }
  return { riskLevel: "low", riskScore };
}

export function citizenReportToBreedingArea(report: CitizenReport): BreedingArea {
  const { riskLevel, riskScore } = riskFromCnn(report);
  const districtName =
    DISTRICT_BY_CODE[report.districtId as OpenApiDistrictCode]?.name ?? report.districtName;
  const cleared = report.status === "dismissed" || report.status === "resolved";
  return {
    id: report.id,
    name: report.title,
    districtId: report.districtId,
    districtName,
    mohArea: report.mohArea,
    lat: report.lat,
    lng: report.lng,
    radiusMeters: REPORT_MAP_RADIUS_METERS,
    habitatType: "stagnant_water",
    riskScore,
    riskLevel,
    larvalIndex: 0,
    status: cleared ? "cleared" : "active",
    lastInspectedAt: report.submittedAt,
    nearbyReportsCount: 1,
    contributingFactors: [report.cnnAnalysis.predictedClass],
    notes: report.description,
  };
}

export function breedingMapTooltipLine(area: BreedingArea, liveFromReports: boolean): string {
  if (liveFromReports) {
    return `${area.districtName} · Score ${area.riskScore}/100`;
  }
  return `${area.districtName} · ${getHabitatLabel(area.habitatType)} · Score ${area.riskScore}/100`;
}
