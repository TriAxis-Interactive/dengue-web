import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { openApiReportToCitizenReport } from "../lib/report-adapter";

const base = {
  id: "11111111-1111-1111-1111-111111111111",
  status: "queued",
  districtCode: "COL",
  location: { latitude: 6.9271, longitude: 79.8612 },
  createdAt: "2026-12-18T06:00:00Z",
  updatedAt: "2026-12-18T06:00:00Z",
};

describe("live report status mapping", () => {
  it("maps analyzed and analyzing onto officer UI statuses", () => {
    assert.equal(openApiReportToCitizenReport({ ...base, status: "analyzed" }).status, "verified");
    assert.equal(openApiReportToCitizenReport({ ...base, status: "analyzing" }).status, "under_review");
  });
});
