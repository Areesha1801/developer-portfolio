import { expect, test } from "@playwright/test";

for (const width of [320, 390]) {
  test(`text at 200% fits a ${width} px phone`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    // The same as choosing a 32px font size in the browser's settings. The usual size is 16px.
    const browser = await page.context().newCDPSession(page);
    await browser.send("Page.setFontSizes", { fontSizes: { standard: 32 } });
    await page.goto("/");
    await expect(page.locator("html")).toHaveCSS("font-size", "32px");

    await page.getByRole("button", { name: "Menu" }).click();
    await expect(page.getByRole("link", { name: "Experience" })).toBeVisible();

    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(pageWidth).toBeLessThanOrEqual(width);
  });
}
