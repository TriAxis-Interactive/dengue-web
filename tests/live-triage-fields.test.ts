import assert from "node:assert/strict";
import { describe, it } from "node:test";

describe("live triage fields", () => {
  it("hides local-only notes and assigned unit when the dashboard is live", async () => {
    const { showLocalOnlyTriageFields } = await import("../lib/live-triage-fields");
    assert.equal(showLocalOnlyTriageFields(true), false);
    assert.equal(showLocalOnlyTriageFields(false), true);
  });
});
