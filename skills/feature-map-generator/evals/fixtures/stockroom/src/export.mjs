import { loadWarehouse } from "./inventory.mjs";

export function exportWarehouse(warehouse) {
  const rows = loadWarehouse(warehouse).map(({ sku, location }) => `${sku},${location}`);
  return ["sku,warehouse", ...rows].join("\n") + "\n";
}
