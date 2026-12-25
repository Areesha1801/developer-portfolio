import { expect, test } from "@playwright/test";

test("a visitor sees Areesha's name as the main heading", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: "Wrong Name", exact: true }),
  ).toBeVisible();
});
