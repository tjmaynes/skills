import { expect, test } from "@playwright/test";

test("a pinned note survives reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Pin note" }).click();
  await page.reload();
  await expect(page.getByRole("button", { name: "Unpin note" })).toBeVisible();
});
