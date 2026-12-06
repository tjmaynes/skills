import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";

test("CSV export includes only stock from the selected warehouse", () => {
  const csv = execFileSync(process.execPath, [
    "cli/stockroom.mjs", "export", "--warehouse", "east",
  ], { encoding: "utf8" });

  assert.equal(csv, "sku,warehouse\nwidget-1,east\n");
});
