import { exportWarehouse } from "../src/export.mjs";

const [command, flag, warehouse] = process.argv.slice(2);

if (command === "export" && flag === "--warehouse" && warehouse) {
  process.stdout.write(exportWarehouse(warehouse));
} else {
  process.stderr.write("Usage: stockroom export --warehouse LOCATION\n");
  process.exitCode = 2;
}
