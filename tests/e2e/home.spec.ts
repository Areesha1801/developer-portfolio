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

// On a phone, both places start below the screen, so only a working jump brings them into view.
test.describe("on a phone, 390 px", () => {
  test.use({ viewport: { width: 390, height: 664 } });

  test("View projects goes to the projects", async ({ page }) => {
    await page.goto("/");
    const heading = page.getByRole("heading", { level: 2, name: "Projects" });
    await expect(heading).not.toBeInViewport();

    await page.getByRole("link", { name: "View projects" }).click();

    await expect(page).toHaveURL("/#projects");
    await expect(heading).toBeInViewport();
  });

  test("each row of the project list jumps to its card", async ({ page }) => {
    await page.goto("/");
    const rows = page.getByRole("navigation", { name: "Selected projects" }).getByRole("link");
    const cards = page.locator("#projects").getByRole("article");
    await expect(rows).not.toHaveCount(0);
    await expect(cards).toHaveCount(await rows.count());

    for (const [index, row] of (await rows.all()).entries()) {
      await page.goto("/");
      const title = cards.nth(index).getByRole("heading", { level: 3 });
      await expect(title).not.toBeInViewport();
      await expect(row).toContainText((await title.textContent()) ?? "");

      await row.click();

      await expect(title).toBeInViewport();
    }
  });
});
