const inventory = [
  { sku: "widget-1", location: "east" },
  { sku: "widget-2", location: "west" },
];

export function loadWarehouse(warehouse) {
  return inventory.filter(({ location }) => location === warehouse);
}
