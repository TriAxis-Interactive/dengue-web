import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

describe("district code alignment", () => {
  it("uses COL as the Colombo mock report districtId", () => {
    const mock = readFileSync(path.join(root, "lib", "mock-data.ts"), "utf8");
    assert.equal(/id: "RPT-2026-0412"[\s\S]*?districtId: "COL"/.test(mock), true);
    assert.equal(mock.includes('districtId: "colombo"'), false);
  });

  it("uses OpenAPI codes as mock district forecast ids", () => {
    const mock = readFileSync(path.join(root, "lib", "mock-data.ts"), "utf8");
    assert.equal(mock.includes('id: "COL"'), true);
    assert.equal(mock.includes('id: "colombo"'), false);
  });

  it("maps live forecast adapter ids to district codes", () => {
    const adapter = readFileSync(path.join(root, "lib", "forecast-adapter.ts"), "utf8");
    assert.equal(adapter.includes("id: meta.code"), true);
    assert.equal(adapter.includes("id: meta.code.toLowerCase()"), false);
  });
});
