import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { citizenReportToBreedingArea } from "../lib/report-map";
import type { CitizenReport } from "../types/domain";

const report: CitizenReport = {
  id: "11111111-1111-1111-1111-111111111111",
  title: "Demo seed report for COL",
  description: "Demo seed report for COL",
  districtId: "COL",
  districtName: "Colombo",
  mohArea: "—",
  address: "6.92710, 79.86120",
  lat: 6.9271,
  lng: 79.8612,
  submittedAt: "2026-12-18T06:00:00Z",
  reporterType: "citizen",
  photoUrl: "http://localhost:8000/v1/media/reports/11111111-1111-1111-1111-111111111111/photo",
  status: "verified",
  priority: "high",
  cnnAnalysis: {
    modelVersion: "demo-seed-cnn",
    processedAt: "2026-12-18T06:00:00Z",
    isBreedingSiteDetected: true,
    predictedClass: "breeding_likely",
    confidence: 0.85,
    overallRiskScore: 85,
    summary: "Model predicted breeding_likely (85% confidence).",
    detections: [],
  },
  reviewNotes: [],
};

describe("report to breeding map point", () => {
  it("plots the report coordinates with the locked radius", () => {
    const area = citizenReportToBreedingArea(report);
    assert.equal(area.lat, report.lat);
    assert.equal(area.radiusMeters, 80);
    assert.equal(area.districtId, "COL");
  });

  it("omits dummy habitat from live report-backed tooltips", async () => {
    const { breedingMapTooltipLine } = await import("../lib/report-map");
    const area = citizenReportToBreedingArea(report);
    assert.equal(breedingMapTooltipLine(area, true), "Colombo · Score 85/100");
    assert.match(breedingMapTooltipLine(area, false), /Stagnant/);
  });
});
