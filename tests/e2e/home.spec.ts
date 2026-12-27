import { expect, test } from "@playwright/test";

test("the footer shows the year the site was built", async ({ page }) => {
  await page.goto("/");

  // The tests run right after the build, so its year is this year.
  await expect(page.getByRole("contentinfo")).toContainText(
    `Areesha Asif, ${new Date().getFullYear()}`,
  );
});

test("a visitor sees Areesha's name as the main heading", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { level: 1, name: "Areesha Asif", exact: true }),
  ).toBeVisible();
});
