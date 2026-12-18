import assert from "node:assert/strict";
import { describe, it } from "node:test";

describe("report status cache invalidation", () => {
  it("refreshes breeding areas after a live report status change", async () => {
    const { QUERY_PREFIXES_AFTER_REPORT_STATUS } = await import("../lib/query-invalidation");
    assert.ok(QUERY_PREFIXES_AFTER_REPORT_STATUS.includes("breeding-areas"));
    assert.ok(QUERY_PREFIXES_AFTER_REPORT_STATUS.includes("reports"));
  });
});
