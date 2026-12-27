import { expect, test, type Page } from "@playwright/test";

const skipLink = (page: Page) => page.getByRole("link", { name: "Skip to content" });

// The second address shows the "not found" page, which must have the link too.
for (const path of ["/", "/no-such-page"]) {
  test(`the first Tab on ${path} offers a way past the header`, async ({ page }) => {
    await page.goto(path);
    await expect(skipLink(page)).not.toBeInViewport();

    await page.keyboard.press("Tab");
    await expect(skipLink(page)).toBeFocused();
    await expect(skipLink(page)).toBeInViewport({ ratio: 1 });

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`${path}#content`);
    await expect(skipLink(page)).not.toBeInViewport();

    // The next stop is past the header: the content has no links yet, so it is the footer.
    await page.keyboard.press("Tab");
    await expect(page.getByRole("contentinfo").getByRole("link").first()).toBeFocused();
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
