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
    assert.equal(critical.status, "active");
  });

  it("maps acknowledged alert status from the live API", () => {
    const acked = openApiAlertToAlert({
      id: "a-3",
      level: "warning",
      title: "t",
      message: "m",
      createdAt: "2026-12-18T06:00:00Z",
      status: "acknowledged",
      acknowledgedAt: "2026-12-18T07:00:00Z",
    });
    assert.equal(acked.status, "acknowledged");
    assert.equal(acked.acknowledgedAt, "2026-12-18T07:00:00Z");
  });

  it("captions acknowledged alerts from status instead of a missing officer name", async () => {
    const { alertTriageCaption } = await import("../lib/alert-adapter");
    const acked = openApiAlertToAlert({
      id: "a-3",
      level: "warning",
      title: "t",
      message: "m",
      createdAt: "2026-12-18T06:00:00Z",
      status: "acknowledged",
      acknowledgedAt: "2026-12-18T07:00:00Z",
    });
    assert.equal(alertTriageCaption(acked), "Acknowledged");
    assert.equal(
      alertTriageCaption({ status: "active", acknowledgedAt: undefined }),
      "Awaiting officer acknowledgment"
    );
  });
});
