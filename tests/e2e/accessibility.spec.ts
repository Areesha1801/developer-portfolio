import { expect, test, type Page } from "@playwright/test";

const skipLink = (page: Page) => page.getByRole("link", { name: "Skip to content" });

const viewProjects = (page: Page) => page.getByRole("link", { name: "View projects" });
const firstFooterLink = (page: Page) => page.getByRole("contentinfo").getByRole("link").first();

for (const { path, nextStop } of [
  { path: "/", nextStop: viewProjects },
  // The "not found" page must have the link too. Its content has no links, so the footer is next.
  { path: "/no-such-page", nextStop: firstFooterLink },
]) {
  test(`the first Tab on ${path} offers a way past the header`, async ({ page }) => {
    await page.goto(path);
    await expect(skipLink(page)).not.toBeInViewport();

    await page.keyboard.press("Tab");
    await expect(skipLink(page)).toBeFocused();
    await expect(skipLink(page)).toBeInViewport({ ratio: 1 });

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`${path}#content`);
    await expect(skipLink(page)).not.toBeInViewport();

    // The next stop is past the header.
    await page.keyboard.press("Tab");
    await expect(nextStop(page)).toBeFocused();
  });
}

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
