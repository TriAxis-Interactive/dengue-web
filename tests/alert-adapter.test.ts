import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { openApiAlertToAlert } from "../lib/alert-adapter";

describe("live alert mapping", () => {
  it("maps backend critical and warning levels onto the alerts page", () => {
    const critical = openApiAlertToAlert({
      id: "a-1",
      level: "critical",
      districtCode: "COL",
      title: "COL 14-day critical forecast",
      message: "COL is at very_high risk over the next 14 days.",
      createdAt: "2026-12-10T06:00:00Z",
    });
    const warning = openApiAlertToAlert({
      id: "a-2",
      level: "warning",
      districtCode: "GAM",
      title: "GAM 14-day warning forecast",
      message: "GAM is at high risk over the next 14 days.",
      createdAt: "2026-12-10T06:00:00Z",
    });

    assert.equal(critical.severity, "critical");
    assert.equal(critical.districtId, "COL");
    assert.equal(critical.districtName, "Colombo");
    assert.equal(warning.severity, "high");
    assert.equal(warning.districtId, "GAM");
  });
});
